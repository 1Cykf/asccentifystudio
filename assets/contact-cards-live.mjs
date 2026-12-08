// Silky, fade-first dynamic animations and click interactions for the 3 /contact cards.
export function initContactCardsLive() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (window.__ascContactCardsLiveInit) return;
  window.__ascContactCardsLiveInit = true;

  // Baseline <-> improved score targets with smooth rAF interpolation
  const AUDIT_TARGETS = [
    [
      { num: 42, bar: 42, fmt: (n) => `${Math.round(n)}` },
      { num: 68, bar: 68, fmt: (n) => `${Math.round(n)}` },
      { num: 1.2, bar: 24, fmt: (n) => `${n.toFixed(1)}%` },
      { num: 18, bar: 78, fmt: (n) => `${Math.round(n)}h/wk` },
    ],
    [
      { num: 78, bar: 78, fmt: (n) => `${Math.round(n)}` },
      { num: 91, bar: 91, fmt: (n) => `${Math.round(n)}` },
      { num: 3.1, bar: 62, fmt: (n) => `${n.toFixed(1)}%` },
      { num: 5, bar: 26, fmt: (n) => `${Math.round(n)}h/wk` },
    ],
  ];

  // Single-pill glide sequence so pills crossfade calmly one at a time
  const PILL_SEQUENCE = [
    ["Website", "AI automation"],
    ["Website", "Web app"],
    ["Web app", "Mobile app"],
    ["Mobile app", "Redesign"],
    ["Website", "Redesign"],
  ];

  let pillIdx = 0;
  let auditTargetIdx = 0;
  let auditRafId = null;
  let currentAudit = AUDIT_TARGETS[0].map((m) => ({ num: m.num, bar: m.bar }));
  let roadmapStep = 2; // 0..3 -> calm 0 -> 1 -> 2 -> 3 fade cycle
  let pillUserLocked = false;
  let auditUserLocked = false;
  let roadmapUserLocked = false;

  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const applyPills = (card, activeSet) => {
    card.querySelectorAll(".asc-call-pill").forEach((pill) => {
      pill.classList.toggle("asc-call-pill--active", activeSet.includes(pill.textContent.trim()));
    });
  };

  const animateAuditTo = (card, nextTargetIdx, durationMs = 950) => {
    if (auditRafId) cancelAnimationFrame(auditRafId);
    const fromState = currentAudit.map((x) => ({ ...x }));
    const toState = AUDIT_TARGETS[nextTargetIdx];
    const rows = card.querySelectorAll(".asc-call-mrow");
    const t0 = performance.now();

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const e = easeInOutCubic(p);
      rows.forEach((row, idx) => {
        const from = fromState[idx];
        const to = toState[idx];
        if (!from || !to) return;
        const bar = from.bar + (to.bar - from.bar) * e;
        const num = from.num + (to.num - from.num) * e;
        currentAudit[idx].bar = bar;
        currentAudit[idx].num = num;
        const fill = row.querySelector(".asc-call-mfill");
        const val = row.querySelector(".asc-call-mval");
        if (fill) fill.style.width = `${bar.toFixed(2)}%`;
        if (val) val.textContent = to.fmt(num);
      });
      if (p < 1) {
        auditRafId = requestAnimationFrame(tick);
      } else {
        auditRafId = null;
      }
    };

    auditRafId = requestAnimationFrame(tick);
  };

  const applyRoadmap = (card, checkedCount) => {
    card.querySelectorAll(".asc-call-crow").forEach((row, idx) => {
      const done = idx < checkedCount;
      const icon = row.querySelector(".asc-call-cicon");
      const label = row.querySelector(".asc-call-clabel");
      if (icon) icon.classList.toggle("asc-call-cicon--todo", !done);
      if (label) label.classList.toggle("asc-call-clabel--muted", !done);
    });
  };

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    const pill = t.closest(".asc-call-expect .asc-call-pill");
    if (pill) {
      pillUserLocked = true;
      pill.classList.toggle("asc-call-pill--active");
      return;
    }

    const crow = t.closest(".asc-call-expect .asc-call-crow");
    if (crow) {
      roadmapUserLocked = true;
      const icon = crow.querySelector(".asc-call-cicon");
      const label = crow.querySelector(".asc-call-clabel");
      if (icon && label) {
        const nowDone = icon.classList.contains("asc-call-cicon--todo");
        icon.classList.toggle("asc-call-cicon--todo", !nowDone);
        label.classList.toggle("asc-call-clabel--muted", !nowDone);
      }
      return;
    }

    const auditPanel = t.closest(".asc-call-expect .asc-call-metrics");
    if (auditPanel) {
      auditUserLocked = true;
      const card = auditPanel.closest(".asc-call-expect__card");
      if (card) {
        auditTargetIdx = (auditTargetIdx + 1) % AUDIT_TARGETS.length;
        animateAuditTo(card, auditTargetIdx, 650);
      }
    }
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Fast, smooth fade cadence without harsh jumps
  setInterval(() => {
    const cards = document.querySelectorAll(".asc-call-expect .asc-call-expect__card");
    if (cards.length < 3 || pillUserLocked) return;
    pillIdx = (pillIdx + 1) % PILL_SEQUENCE.length;
    applyPills(cards[0], PILL_SEQUENCE[pillIdx]);
  }, 1350);

  setInterval(() => {
    const cards = document.querySelectorAll(".asc-call-expect .asc-call-expect__card");
    if (cards.length < 3 || auditUserLocked) return;
    auditTargetIdx = (auditTargetIdx + 1) % AUDIT_TARGETS.length;
    animateAuditTo(cards[1], auditTargetIdx, 950);
  }, 2100);

  setInterval(() => {
    const cards = document.querySelectorAll(".asc-call-expect .asc-call-expect__card");
    if (cards.length < 3 || roadmapUserLocked) return;
    roadmapStep = (roadmapStep + 1) % 4; // 0 -> 1 -> 2 -> 3 -> 0 (gentle fade out before restarting)
    applyRoadmap(cards[2], roadmapStep);
  }, 1050);
}

initContactCardsLive();
