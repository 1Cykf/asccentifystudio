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

type Metric = { label: string; tone: string; fmt: (n: number) => string };
const METRICS: Metric[] = [
  { label: "Site speed", tone: "bg-title", fmt: (n) => `${Math.round(n)}` },
  { label: "Mobile UX", tone: "bg-mist", fmt: (n) => `${Math.round(n)}` },
  { label: "Conversion", tone: "bg-[#687679]", fmt: (n) => `${n.toFixed(1)}%` },
  { label: "Manual work", tone: "bg-[#9aa3a6]", fmt: (n) => `${Math.round(n)}h/wk` },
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

const panel =
  "flex min-h-42 w-full flex-col justify-center gap-3 rounded-[10px] border border-mist/14 bg-[#0e1012] px-4.5 py-4 max-[1060.02px]:min-h-0";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const Check = () => (
  <svg className="opacity-0 transition-opacity duration-400 ease-out group-data-done/check:opacity-100" width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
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
    const rows = auditRef.current?.querySelectorAll<HTMLElement>("[data-metric]");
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
        row.querySelector<HTMLElement>("[data-fill]")!.style.width = `${b.toFixed(2)}%`;
        row.querySelector<HTMLElement>("[data-value]")!.textContent = METRICS[i].fmt(n);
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
    <div key="project" className={panel}>
      <div className="flex items-center gap-2.5">
        <span className="flex size-7 flex-none items-center justify-center rounded-full border border-mist/18 bg-[#1a1e20] text-mist">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="5.5" r="2.6" stroke="currentColor" strokeWidth="1.4" />
            <path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
        <span>
          <span className="block text-[12px] leading-[1.2] font-normal text-title">Your project</span>
          <span className="mt-0.5 block text-[10.5px] leading-[1.2] font-light text-muted">What are we building?</span>
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {PILLS.map((p) => (
          <span
            key={p}
            className="cursor-pointer rounded-md border border-mist/12 bg-[#171a1c] px-2.5 py-1.5 text-[10.5px] leading-none font-normal whitespace-nowrap text-[#9aa2a5] transition-[background-color,border-color,color] duration-480 ease-out select-none hover:border-mist/32 hover:text-title data-active:border-title data-active:bg-title data-active:text-ink data-active:hover:border-paper data-active:hover:bg-paper"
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
      className={`${panel} cursor-pointer`}
      ref={auditRef}
      onClick={() => {
        locked.current.audit = true;
        animateAudit(650);
      }}
    >
      <span className="font-mono text-[9.5px] font-normal tracking-[0.16em] text-muted uppercase">Quick audit</span>
      <div className="flex flex-col gap-2.25">
        {METRICS.map((m, i) => (
          <div key={m.label} data-metric className="grid grid-cols-[68px_minmax(0,1fr)_36px] items-center gap-2">
            <span className="text-[10.5px] font-light whitespace-nowrap text-[#b2b9bc]">{m.label}</span>
            <span className="relative h-1.25 overflow-hidden rounded-full bg-[#1c2022]">
              <span data-fill className={`block h-full rounded-full ${m.tone}`} style={{ width: `${AUDITS[0][i][1]}%` }} />
            </span>
            <span data-value className="font-mono text-[9.5px] font-normal text-right whitespace-nowrap text-muted tabular-nums">{m.fmt(AUDITS[0][i][0])}</span>
          </div>
        ))}
      </div>
    </div>,
    <div key="roadmap" className={panel}>
      <span className="font-mono text-[9.5px] font-normal tracking-[0.16em] text-muted uppercase">Your roadmap</span>
      <div className="flex flex-col gap-2.75 py-0.5">
        {ROADMAP.map((r, i) => (
          <span
            key={r.label}
            className="group/check flex cursor-pointer items-center gap-2.25 select-none"
            data-done={done[i] || undefined}
            onClick={() => {
              locked.current.roadmap = true;
              setDone((d) => d.map((v, j) => (j === i ? !v : v)));
            }}
          >
            <span className="flex size-4 flex-none items-center justify-center rounded-full border-[1.5px] border-mist/28 text-ink transition-[background-color,border-color] duration-450 ease-out group-data-done/check:border-title group-data-done/check:bg-title">
              <Check />
            </span>
            <span className="text-[11.5px] font-light text-muted transition-[color] duration-450 ease-out group-data-done/check:text-title">{r.label}</span>
            {r.tag ? <span className="ml-auto font-mono text-[9.5px] font-normal whitespace-nowrap text-muted">{r.tag}</span> : null}
          </span>
        ))}
      </div>
    </div>,
  ];

  return (
    <ul className="grid w-full grid-cols-3 gap-4.5 max-[1060.02px]:mx-auto max-[1060.02px]:max-w-140 max-[1060.02px]:grid-cols-1 max-[1060.02px]:gap-5 max-tablet:max-w-full max-tablet:gap-4.5">
      {expectSteps.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-6 rounded-[14px] border border-mist/14 bg-card p-6 hover:border-mist/28 max-tablet:gap-5 max-tablet:p-5" data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
          <div className="flex w-full" aria-hidden="true">
            {illustrations[i]}
          </div>
          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-[20px] leading-[1.25] font-light text-title">{s.title}</h3>
            <p className="text-[14.5px] leading-[1.62] font-light text-mist/72">{s.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
