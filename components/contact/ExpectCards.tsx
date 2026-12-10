"use client";

import { useEffect, useRef, useState } from "react";
import { expectSteps } from "../../lib/contact";

const PILLS = ["Website", "Web app", "AI automation", "Mobile app", "Redesign"];
const PILL_SEQUENCE = [
  ["Website", "AI automation"],
  ["Website", "Web app"],
  ["Web app", "Mobile app"],
  ["Mobile app", "Redesign"],
  ["Website", "Redesign"],
];

type Metric = { label: string; tone: "high" | "base" | "low" | "mid"; fmt: (n: number) => string };
const METRICS: Metric[] = [
  { label: "Site speed", tone: "high", fmt: (n) => `${Math.round(n)}` },
  { label: "Mobile UX", tone: "base", fmt: (n) => `${Math.round(n)}` },
  { label: "Conversion", tone: "low", fmt: (n) => `${n.toFixed(1)}%` },
  { label: "Manual work", tone: "mid", fmt: (n) => `${Math.round(n)}h/wk` },
];
/** Before / after audit scores: [value, bar %] per metric. */
const AUDITS = [
  [[42, 42], [68, 68], [1.2, 24], [18, 78]],
  [[78, 78], [91, 91], [3.1, 62], [5, 26]],
];

const ROADMAP = [
  { label: "Scope & priorities" },
  { label: "Timeline", tag: "4-6 weeks" },
  { label: "Cost estimate" },
];

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const Check = () => (
  <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2.5 6.2 4.9 8.6 9.6 3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The three "What happens on the call" cards. Each illustration animates on its own loop
 * (pills crossfade, audit bars glide, roadmap ticks) until the visitor clicks it.
 */
export function ExpectCards() {
  const [active, setActive] = useState<string[]>(PILL_SEQUENCE[0]);
  const [done, setDone] = useState<boolean[]>([true, true, false]);
  const auditRef = useRef<HTMLDivElement>(null);
  const audit = useRef({ idx: 0, values: AUDITS[0].map(([n, b]) => ({ n, b })), raf: 0 });
  const locked = useRef({ pills: false, audit: false, roadmap: false });

  const animateAudit = (duration: number) => {
    const state = audit.current;
    const rows = auditRef.current?.querySelectorAll<HTMLElement>(".call-metric");
    if (!rows) return;
    cancelAnimationFrame(state.raf);
    state.idx = (state.idx + 1) % AUDITS.length;
    const from = state.values.map((v) => ({ ...v }));
    const to = AUDITS[state.idx];
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = easeInOutCubic(Math.min(1, (now - t0) / duration));
      rows.forEach((row, i) => {
        const n = from[i].n + (to[i][0] - from[i].n) * e;
        const b = from[i].b + (to[i][1] - from[i].b) * e;
        state.values[i] = { n, b };
        row.querySelector<HTMLElement>(".call-metric__fill")!.style.width = `${b.toFixed(2)}%`;
        row.querySelector<HTMLElement>(".call-metric__val")!.textContent = METRICS[i].fmt(n);
      });
      if (e < 1) state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pillIdx = 0;
    let step = 2;
    const timers = [
      window.setInterval(() => {
        if (locked.current.pills) return;
        pillIdx = (pillIdx + 1) % PILL_SEQUENCE.length;
        setActive(PILL_SEQUENCE[pillIdx]);
      }, 1350),
      window.setInterval(() => {
        if (!locked.current.audit) animateAudit(950);
      }, 2100),
      window.setInterval(() => {
        if (locked.current.roadmap) return;
        step = (step + 1) % 4;
        setDone(ROADMAP.map((_, i) => i < step));
      }, 1050),
    ];
    const state = audit.current;
    return () => {
      timers.forEach(clearInterval);
      cancelAnimationFrame(state.raf);
    };
  }, []);

  const illustrations = [
    <div key="project" className="call-panel">
      <div className="call-panel__head">
        <span className="call-panel__avatar">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="5.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
            <path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <span className="call-panel__title">Your project</span>
          <span className="call-panel__sub">What are we building?</span>
        </span>
      </div>
      <div className="call-pills">
        {PILLS.map((p) => (
          <span
            key={p}
            className="call-pill"
            data-active={active.includes(p) || undefined}
            onClick={() => {
              locked.current.pills = true;
              setActive((a) => (a.includes(p) ? a.filter((x) => x !== p) : [...a, p]));
            }}
          >
            {p}
          </span>
        ))}
      </div>
    </div>,
    <div
      key="audit"
      className="call-panel call-panel--clickable"
      ref={auditRef}
      onClick={() => {
        locked.current.audit = true;
        animateAudit(650);
      }}
    >
      <span className="call-panel__kicker">Quick audit</span>
      <div className="call-metrics">
        {METRICS.map((m, i) => (
          <div key={m.label} className="call-metric">
            <span className="call-metric__label">{m.label}</span>
            <span className="call-metric__track">
              <span className={`call-metric__fill call-metric__fill--${m.tone}`} style={{ width: `${AUDITS[0][i][1]}%` }} />
            </span>
            <span className="call-metric__val">{m.fmt(AUDITS[0][i][0])}</span>
          </div>
        ))}
      </div>
    </div>,
    <div key="roadmap" className="call-panel">
      <span className="call-panel__kicker">Your roadmap</span>
      <div className="call-checks">
        {ROADMAP.map((r, i) => (
          <span
            key={r.label}
            className="call-check"
            data-done={done[i] || undefined}
            onClick={() => {
              locked.current.roadmap = true;
              setDone((d) => d.map((v, j) => (j === i ? !v : v)));
            }}
          >
            <span className="call-check__icon">
              <Check />
            </span>
            <span className="call-check__label">{r.label}</span>
            {r.tag ? <span className="call-check__tag">{r.tag}</span> : null}
          </span>
        ))}
      </div>
    </div>,
  ];

  return (
    <ul className="expect__grid">
      {expectSteps.map((s, i) => (
        <li key={s.title} className="expect-card" data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
          <div className="expect-card__illus" aria-hidden="true">
            {illustrations[i]}
          </div>
          <div className="expect-card__copy">
            <h3 className="expect-card__title">{s.title}</h3>
            <p className="expect-card__desc">{s.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
