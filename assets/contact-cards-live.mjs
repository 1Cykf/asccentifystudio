// Minimalist sculptural SVG line-art illustrations for "What happens on the call" on /contact.
const STYLE_ID = "asc-contact-stages-style";

const STAGE_CSS = `
.asc-call-expect__card {
  background: #08090a;
  border: 1px solid rgba(201, 208, 210, 0.14);
  border-radius: 14px;
  padding: 20px 22px 24px;
  gap: 22px;
  transition: border-color 0.28s ease;
}
.asc-call-expect__card:hover {
  border-color: rgba(201, 208, 210, 0.3);
}
.asc-call-illus {
  width: 100%;
  display: block;
}
.asc-call-artbox {
  position: relative;
  width: 100%;
  height: 186px;
  border-radius: 10px;
  background:
    radial-gradient(220px circle at 50% 52%, rgba(201, 208, 210, 0.065), transparent 70%),
    #0b0d0f;
  border: 1px solid rgba(201, 208, 210, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-sizing: border-box;
}
.asc-call-artnum {
  position: absolute;
  top: 12px;
  left: 14px;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: rgba(201, 208, 210, 0.42);
  pointer-events: none;
  user-select: none;
}
.asc-call-artsvg {
  width: 100%;
  height: 100%;
  display: block;
}

/* Gentle sculptural motion + hover polish */
@keyframes ascCallOrbitSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes ascCallHoverFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-4px); }
}
@keyframes ascCallPulseCore {
  0%, 100% { opacity: 0.72; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.16); }
}
@keyframes ascCallTraceFlow {
  0% { stroke-dashoffset: 180; opacity: 0.25; }
  45% { opacity: 0.95; }
  100% { stroke-dashoffset: 0; opacity: 0.35; }
}

.asc-art-orbit {
  transform-origin: 140px 78px;
  animation: ascCallOrbitSlow 48s linear infinite;
}
.asc-art-core {
  transform-origin: 140px 78px;
  animation: ascCallPulseCore 3.8s ease-in-out infinite;
}
.asc-art-aperture {
  transform-origin: 140px 78px;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.35s ease;
}
.asc-call-expect__card:hover .asc-art-aperture {
  transform: scale(0.92) rotate(12deg);
  stroke: rgba(235, 240, 242, 0.78);
}

.asc-art-layer-top {
  animation: ascCallHoverFloat 4.6s ease-in-out infinite;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-art-layer-mid {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-call-expect__card:hover .asc-art-layer-top {
  animation-play-state: paused;
  transform: translateY(-6px);
}
.asc-call-expect__card:hover .asc-art-layer-mid {
  transform: translateY(-2px);
}

.asc-art-trace {
  stroke-dasharray: 46 134;
  animation: ascCallTraceFlow 4.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.asc-art-apex {
  transform-origin: 214px 36px;
  animation: ascCallPulseCore 3.2s ease-in-out infinite;
}

@media (max-width: 1060px) {
  .asc-call-artbox {
    height: 172px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .asc-art-orbit,
  .asc-art-core,
  .asc-art-layer-top,
  .asc-art-trace,
  .asc-art-apex {
    animation: none !important;
  }
}
`;

const ART_SVGS = [
  // 01: Precision Focus Aperture & Orbital Lens
  `
  <div class="asc-call-artbox">
    <span class="asc-call-artnum">01</span>
    <svg class="asc-call-artsvg" viewBox="0 0 280 156" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ascGlow01" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e5e9ea" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#e5e9ea" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="140" cy="78" r="54" fill="url(#ascGlow01)"/>
      <line x1="54" y1="78" x2="226" y2="78" stroke="rgba(201,208,210,0.12)" stroke-width="1"/>
      <line x1="140" y1="14" x2="140" y2="142" stroke="rgba(201,208,210,0.12)" stroke-width="1"/>
      <g class="asc-art-orbit">
        <circle cx="140" cy="78" r="56" stroke="rgba(201,208,210,0.18)" stroke-width="1" stroke-dasharray="3 6"/>
        <circle cx="140" cy="22" r="2.2" fill="rgba(201,208,210,0.65)"/>
        <circle cx="196" cy="78" r="1.8" fill="rgba(201,208,210,0.45)"/>
      </g>
      <circle class="asc-art-aperture" cx="140" cy="78" r="40" stroke="rgba(201,208,210,0.34)" stroke-width="1.15"/>
      <path d="M140 48 L170 78 L140 108 L110 78 Z" fill="rgba(16,19,22,0.85)" stroke="rgba(229,233,234,0.72)" stroke-width="1.25"/>
      <path d="M140 60 L158 78 L140 96 L122 78 Z" stroke="rgba(201,208,210,0.28)" stroke-width="1"/>
      <circle class="asc-art-core" cx="140" cy="78" r="4.2" fill="#f2f5f6"/>
    </svg>
  </div>
  `,
  // 02: Isometric Layered System Architecture Inspection
  `
  <div class="asc-call-artbox">
    <span class="asc-call-artnum">02</span>
    <svg class="asc-call-artsvg" viewBox="0 0 280 156" fill="none" aria-hidden="true">
      <line x1="140" y1="22" x2="140" y2="134" stroke="rgba(201,208,210,0.14)" stroke-width="1" stroke-dasharray="2 4"/>
      <!-- Bottom foundation plane -->
      <path d="M140 76 L200 102 L140 128 L80 102 Z" fill="rgba(201,208,210,0.03)" stroke="rgba(201,208,210,0.24)" stroke-width="1.1"/>
      <!-- Vertical corner guides -->
      <line x1="80" y1="54" x2="80" y2="102" stroke="rgba(201,208,210,0.12)" stroke-width="1"/>
      <line x1="200" y1="54" x2="200" y2="102" stroke="rgba(201,208,210,0.12)" stroke-width="1"/>
      <!-- Middle diagnostic wireframe plane -->
      <g class="asc-art-layer-mid">
        <path d="M140 53 L200 79 L140 105 L80 79 Z" fill="rgba(12,14,17,0.88)" stroke="rgba(201,208,210,0.44)" stroke-width="1.15"/>
        <line x1="110" y1="66" x2="170" y2="92" stroke="rgba(201,208,210,0.16)" stroke-width="1"/>
        <line x1="170" y1="66" x2="110" y2="92" stroke="rgba(201,208,210,0.16)" stroke-width="1"/>
      </g>
      <!-- Top active focal plane -->
      <g class="asc-art-layer-top">
        <path d="M140 28 L200 54 L140 80 L80 54 Z" fill="rgba(229,233,234,0.06)" stroke="rgba(242,245,246,0.84)" stroke-width="1.25"/>
        <circle cx="140" cy="54" r="3.4" fill="#f2f5f6"/>
      </g>
    </svg>
  </div>
  `,
  // 03: Ascending Architectural Milestones & Trajectory Vector
  `
  <div class="asc-call-artbox">
    <span class="asc-call-artnum">03</span>
    <svg class="asc-call-artsvg" viewBox="0 0 280 156" fill="none" aria-hidden="true">
      <line x1="42" y1="122" x2="238" y2="122" stroke="rgba(201,208,210,0.18)" stroke-width="1"/>
      <!-- Subtle vertical grid guides -->
      <line x1="66" y1="100" x2="66" y2="122" stroke="rgba(201,208,210,0.22)" stroke-width="1"/>
      <line x1="140" y1="68" x2="140" y2="122" stroke="rgba(201,208,210,0.28)" stroke-width="1"/>
      <line x1="214" y1="36" x2="214" y2="122" stroke="rgba(201,208,210,0.38)" stroke-width="1"/>
      <!-- Stepped architectural blocks -->
      <rect x="52" y="100" width="28" height="22" rx="3" fill="rgba(201,208,210,0.04)" stroke="rgba(201,208,210,0.22)" stroke-width="1"/>
      <rect x="126" y="68" width="28" height="54" rx="3" fill="rgba(201,208,210,0.06)" stroke="rgba(201,208,210,0.34)" stroke-width="1"/>
      <rect x="200" y="36" width="28" height="86" rx="3" fill="rgba(229,233,234,0.08)" stroke="rgba(235,240,242,0.65)" stroke-width="1.15"/>
      <!-- Precision trajectory path -->
      <path d="M66 100 C98 100, 108 68, 140 68 C172 68, 182 36, 214 36" stroke="rgba(201,208,210,0.32)" stroke-width="1.35" stroke-linecap="round"/>
      <path class="asc-art-trace" d="M66 100 C98 100, 108 68, 140 68 C172 68, 182 36, 214 36" stroke="#f2f5f6" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Milestone vertices -->
      <circle cx="66" cy="100" r="3" fill="#0b0d0f" stroke="#c9d0d2" stroke-width="1.4"/>
      <circle cx="140" cy="68" r="3.2" fill="#0b0d0f" stroke="#e5e9ea" stroke-width="1.5"/>
      <circle class="asc-art-apex" cx="214" cy="36" r="4" fill="#f2f5f6"/>
    </svg>
  </div>
  `,
];

export function initContactCardsLive() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (window.__ascContactCardsLiveInit) return;
  window.__ascContactCardsLiveInit = true;

  const ensureUpgraded = () => {
    if (!document.head || !document.body) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = STAGE_CSS;
      document.head.appendChild(style);
    }

    const cards = document.querySelectorAll(".asc-call-expect .asc-call-expect__card");
    cards.forEach((card, idx) => {
      const illus = card.querySelector(".asc-call-illus");
      if (!illus || !ART_SVGS[idx]) return;
      if (illus.getAttribute("data-asc-upgraded") === "1") return;
      illus.setAttribute("data-asc-upgraded", "1");
      illus.innerHTML = ART_SVGS[idx];
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureUpgraded, { once: true });
  } else {
    ensureUpgraded();
  }

  new MutationObserver(ensureUpgraded).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

initContactCardsLive();
