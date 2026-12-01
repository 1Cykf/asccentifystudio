const BOTTOM_BLUR_ID = "asccentify-bottom-blur";
const TOP_BLUR_ID = "asccentify-top-blur";
const PROGRESS_ID = "asccentify-scroll-progress";
const HERO_CUE_ID = "asccentify-hero-scroll-cue";
const STYLE_ID = "asccentify-bottom-blur-style";

const BLUR_CSS = `
#${BOTTOM_BLUR_ID},
#${TOP_BLUR_ID} {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 2;
  pointer-events: none;
  opacity: 1;
}
#${BOTTOM_BLUR_ID} {
  bottom: 0;
  height: 148px;
  transition: opacity 320ms cubic-bezier(0.25, 0, 0, 1);
}
#${TOP_BLUR_ID} {
  top: 0;
  height: 132px;
  transition: opacity 700ms cubic-bezier(0.25, 0, 0, 1);
}
#${BOTTOM_BLUR_ID}.asc-blur-hidden,
#${TOP_BLUR_ID}.asc-blur-hidden {
  opacity: 0;
}
#${BOTTOM_BLUR_ID} .asc-blur-layer,
#${TOP_BLUR_ID} .asc-blur-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* Progressive bottom edge blur */
#${BOTTOM_BLUR_ID} .asc-blur-1 {
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);
  mask-image: linear-gradient(to bottom, transparent 0%, black 22%, black 48%, transparent 72%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 22%, black 48%, transparent 72%);
}
#${BOTTOM_BLUR_ID} .asc-blur-2 {
  backdrop-filter: blur(2.5px);
  -webkit-backdrop-filter: blur(2.5px);
  mask-image: linear-gradient(to bottom, transparent 18%, black 42%, black 68%, transparent 92%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 18%, black 42%, black 68%, transparent 92%);
}
#${BOTTOM_BLUR_ID} .asc-blur-3 {
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  mask-image: linear-gradient(to bottom, transparent 36%, black 60%, black 86%, transparent 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 36%, black 60%, black 86%, transparent 100%);
}
#${BOTTOM_BLUR_ID} .asc-blur-4 {
  backdrop-filter: blur(9px);
  -webkit-backdrop-filter: blur(9px);
  mask-image: linear-gradient(to bottom, transparent 54%, black 78%, black 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 54%, black 78%, black 100%);
}
#${BOTTOM_BLUR_ID} .asc-blur-5 {
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  mask-image: linear-gradient(to bottom, transparent 68%, black 90%, black 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 68%, black 90%, black 100%);
}
#${BOTTOM_BLUR_ID} .asc-blur-fade {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.68) 100%);
}

/* Progressive top navbar blur */
#${TOP_BLUR_ID} .asc-blur-1 {
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);
  mask-image: linear-gradient(to top, transparent 0%, black 22%, black 48%, transparent 72%);
  -webkit-mask-image: linear-gradient(to top, transparent 0%, black 22%, black 48%, transparent 72%);
}
#${TOP_BLUR_ID} .asc-blur-2 {
  backdrop-filter: blur(2.5px);
  -webkit-backdrop-filter: blur(2.5px);
  mask-image: linear-gradient(to top, transparent 18%, black 42%, black 68%, transparent 92%);
  -webkit-mask-image: linear-gradient(to top, transparent 18%, black 42%, black 68%, transparent 92%);
}
#${TOP_BLUR_ID} .asc-blur-3 {
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  mask-image: linear-gradient(to top, transparent 36%, black 60%, black 86%, transparent 100%);
  -webkit-mask-image: linear-gradient(to top, transparent 36%, black 60%, black 86%, transparent 100%);
}
#${TOP_BLUR_ID} .asc-blur-4 {
  backdrop-filter: blur(9px);
  -webkit-backdrop-filter: blur(9px);
  mask-image: linear-gradient(to top, transparent 54%, black 78%, black 100%);
  -webkit-mask-image: linear-gradient(to top, transparent 54%, black 78%, black 100%);
}
#${TOP_BLUR_ID} .asc-blur-5 {
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  mask-image: linear-gradient(to top, transparent 68%, black 90%, black 100%);
  -webkit-mask-image: linear-gradient(to top, transparent 68%, black 90%, black 100%);
}
#${TOP_BLUR_ID} .asc-blur-fade {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.42) 55%, rgba(0, 0, 0, 0) 100%);
}

@media (max-width: 809.98px) {
  #${BOTTOM_BLUR_ID} {
    height: 112px;
  }
  #${TOP_BLUR_ID} {
    height: 96px;
  }
  #${HERO_CUE_ID} {
    bottom: 20px;
  }
}

/* ── Top hairline scroll progress bar ── */
#${PROGRESS_ID} {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 1.5px;
  z-index: 9999;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(201, 208, 210, 0.35), rgba(255, 255, 255, 0.85));
  transform-origin: left center;
  transform: scaleX(0);
  opacity: 0;
  transition: opacity 0.3s ease;
}
#${PROGRESS_ID}.is-active {
  opacity: 1;
}

/* ── Hero scroll-down pill-dot mouse cue ── */
#${HERO_CUE_ID} {
  position: fixed;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  z-index: 5;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0.82;
  transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s ease;
}
#${HERO_CUE_ID}:hover {
  opacity: 1;
}
#${HERO_CUE_ID}.asc-cue-hidden {
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 8px);
}
#${HERO_CUE_ID} .asc-cue-mouse {
  width: 22px;
  height: 36px;
  border-radius: 999px;
  border: 1.8px solid rgba(201, 208, 210, 0.72);
  position: relative;
  display: flex;
  justify-content: center;
}
#${HERO_CUE_ID} .asc-cue-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #c9d0d2;
  position: absolute;
  top: 7px;
  animation: asc-cue-scroll-dot 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes asc-cue-scroll-dot {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  75% {
    transform: translateY(15px);
    opacity: 1;
  }
  100% {
    transform: translateY(18px);
    opacity: 0;
  }
}

/* ── Subtle site-wide micro-interactions ── */
a[data-framer-name*="Button"],
.framer-CxdoA[data-framer-name*="Button"] {
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
a[data-framer-name*="Button"]:hover,
.framer-CxdoA[data-framer-name*="Button"]:hover {
  transform: translateY(-2px);
}
a[data-framer-name*="Button"]:active,
.framer-CxdoA[data-framer-name*="Button"]:active {
  transform: scale(0.97) !important;
}

/* Smooth portfolio card image zoom on hover */
a[href*="/work/"] img {
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
a[href*="/work/"]:hover img {
  transform: scale(1.035);
}

/* Tag pills (all 6 L/M/S Dark & Light variants) - use CSS scale so it never conflicts with Framer inline transform */
.framer-12jn2.framer-164dn13 {
  scale: 1;
  cursor: default !important;
  user-select: none;
  -webkit-user-select: none;
  transition: scale 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.framer-12jn2.framer-164dn13 * {
  cursor: default !important;
}
.framer-12jn2.framer-164dn13:hover {
  scale: 1.08;
  z-index: 2;
}

/* Navbar logo subtle hover */
.framer-UPOM4 {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
}
.framer-UPOM4:hover {
  transform: scale(1.04);
  opacity: 0.9;
}

@media (prefers-reduced-motion: reduce) {
  #${HERO_CUE_ID} .asc-cue-dot {
    animation: none !important;
  }
  a[href*="/work/"] img,
  a[data-framer-name*="Button"],
  .framer-UPOM4 {
    transition: none !important;
  }
}
`;

function createLayers(id) {
  const root = document.createElement("div");
  root.id = id;
  root.setAttribute("aria-hidden", "true");
  for (const cls of ["asc-blur-1", "asc-blur-2", "asc-blur-3", "asc-blur-4", "asc-blur-5", "asc-blur-fade"]) {
    const layer = document.createElement("div");
    layer.className = `asc-blur-layer ${cls}`;
    root.appendChild(layer);
  }
  return root;
}

export function initEdgeBlurs() {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const mount = () => {
    if (!document.body) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = BLUR_CSS;
      document.head.appendChild(style);
    }

    const bottomEl = document.getElementById(BOTTOM_BLUR_ID) || createLayers(BOTTOM_BLUR_ID);
    if (!bottomEl.isConnected) document.body.appendChild(bottomEl);

    const topEl = document.getElementById(TOP_BLUR_ID) || createLayers(TOP_BLUR_ID);
    if (!topEl.isConnected) document.body.appendChild(topEl);

    let progressEl = document.getElementById(PROGRESS_ID);
    if (!progressEl) {
      progressEl = document.createElement("div");
      progressEl.id = PROGRESS_ID;
      progressEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(progressEl);
    }

    let cueEl = document.getElementById(HERO_CUE_ID);
    const isHome = window.location.pathname === "/" || window.location.pathname === "/index.html";
    if (isHome && !cueEl) {
      cueEl = document.createElement("button");
      cueEl.id = HERO_CUE_ID;
      cueEl.type = "button";
      cueEl.setAttribute("aria-label", "Scroll down");
      cueEl.innerHTML = `<span class="asc-cue-mouse"><span class="asc-cue-dot"></span></span>`;
      cueEl.addEventListener("click", () => {
        window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" });
      });
      document.body.appendChild(cueEl);
    }

    const updateVisibility = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressEl.style.transform = `scaleX(${ratio})`;
      progressEl.classList.toggle("is-active", window.scrollY > 12);

      if (cueEl) {
        cueEl.classList.toggle("asc-cue-hidden", window.scrollY > 40);
      }

      const remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
      // Hide bottom blur near the very bottom so the footer links remain razor-sharp.
      bottomEl.classList.toggle("asc-blur-hidden", remaining <= 36);

      const nav = document.querySelector(".framer-tR7CP");
      const navName = nav?.getAttribute("data-framer-name") || "";
      const isLightNav = navName.includes("Light");
      const isMobileMenuOpen = navName.includes("Open");
      topEl.classList.toggle("asc-blur-hidden", window.scrollY <= 10 || isLightNav || isMobileMenuOpen);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
}

initEdgeBlurs();
