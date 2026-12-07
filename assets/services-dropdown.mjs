// Studio-themed Services mega-dropdown wired progressively to Framer's shared header.
const DROPDOWN_ID = "asc-services-dropdown";
const STYLE_ID = "asc-services-dropdown-style";

const SERVICES = [
  {
    title: "Creative Posting",
    desc: "Planned social media visuals that keep your brand recognisable in every post.",
    href: "/creative-posting",
    icon: `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1.4" stroke="currentColor" stroke-width="1.4"/><rect x="10" y="2.5" width="5.5" height="5.5" rx="1.4" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="10" width="5.5" height="5.5" rx="1.4" stroke="currentColor" stroke-width="1.4"/><path d="M12.75 10.2v5.1M10.2 12.75h5.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    title: "Website Development",
    desc: "Fast, responsive websites that explain what you do and make contact easy.",
    href: "/website-development",
    icon: `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M6.2 5.4 2.6 9l3.6 3.6M11.8 5.4 15.4 9l-3.6 3.6M10 4.2 8 13.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    title: "App Development",
    desc: "Mobile apps with clear flows, from early screens to a working product.",
    href: "/app-development",
    icon: `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="5" y="2.25" width="8" height="13.5" rx="1.8" stroke="currentColor" stroke-width="1.4"/><path d="M7.8 13.25h2.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  },
  {
    title: "Product Design",
    desc: "Research, wireframes and polished interfaces shaped around your users.",
    href: "/product-design",
    icon: `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="2.75" width="13" height="12.5" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 6.75h13M7.25 6.75v8.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  },
];

const DROPDOWN_CSS = `
nav.framer-tR7CP {
  opacity: 1 !important;
}
@media (min-width: 810px) {
  nav.framer-tR7CP .framer-1g9lty3 .framer-dnyzcd-container,
  nav.framer-tR7CP .framer-1g9lty3 .framer-efelhb-container {
    display: none !important;
  }
  nav.framer-tR7CP .framer-1g9lty3 .framer-1wvjjh7,
  nav.framer-tR7CP .framer-1g9lty3 .framer-9ycfc6 {
    position: static !important;
    transform: none !important;
    will-change: auto !important;
  }
  nav.framer-tR7CP .framer-1g9lty3 .framer-3d6qea-container {
    position: absolute !important;
    left: 50% !important;
    top: 50% !important;
    transform: translate(-50%, -50%) !important;
    z-index: 5 !important;
  }
  nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"] {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    cursor: default !important;
  }
  nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"]::after {
    content: "";
    display: inline-block;
    width: 9px;
    height: 9px;
    flex: none;
    background-color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M2.5 4.25 6 7.75 9.5 4.25' stroke='%23000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M2.5 4.25 6 7.75 9.5 4.25' stroke='%23000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
    mask-size: contain;
    -webkit-mask-size: contain;
    mask-repeat: no-repeat;
    -webkit-mask-repeat: no-repeat;
    mask-position: center;
    -webkit-mask-position: center;
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
  }
  nav.framer-tR7CP[data-framer-name*="Light"] .framer-3d6qea-container a[aria-label="Services"]::after {
    background-color: var(--token-d3018533-ccc9-45bc-9cdd-b1ac632fea09, #121516);
  }
  html[data-asc-services-open="true"] nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"]::after {
    transform: rotate(180deg);
  }
}

#${DROPDOWN_ID} {
  --dd-bg: rgba(9, 11, 12, 0.96);
  --dd-border: rgba(201, 208, 210, 0.16);
  --dd-shadow: 0 28px 64px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.03) inset;
  --dd-title: #e5e9ea;
  --dd-desc: rgba(201, 208, 210, 0.68);
  --dd-muted: #8d9496;
  --dd-item-hover: rgba(201, 208, 210, 0.06);
  --dd-icon-bg: #131618;
  --dd-icon-border: rgba(201, 208, 210, 0.16);
  --dd-icon-fg: #c9d0d2;
  --dd-side-bg: linear-gradient(180deg, #131618 0%, #0d0f11 100%);
  --dd-side-border: rgba(201, 208, 210, 0.13);
  --dd-chip-bg: #1a1e20;
  --dd-chip-ring: #111416;
  --dd-cta-bg: #c9d0d2;
  --dd-cta-fg: #000000;
  --dd-divider: rgba(201, 208, 210, 0.1);

  position: fixed;
  top: 70px;
  left: 50%;
  right: auto;
  width: min(860px, calc(100vw - 32px));
  z-index: 40;
  background: var(--dd-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--dd-border);
  border-radius: 16px;
  box-shadow: var(--dd-shadow);
  padding: 20px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(248px, 0.85fr);
  gap: 18px;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(-50%, -8px, 0) scale(0.985);
  transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

#${DROPDOWN_ID}[data-theme="light"] {
  --dd-bg: rgba(252, 252, 253, 0.97);
  --dd-border: rgba(18, 21, 22, 0.12);
  --dd-shadow: 0 24px 56px rgba(0, 0, 0, 0.14);
  --dd-title: #121516;
  --dd-desc: rgba(18, 21, 22, 0.66);
  --dd-muted: #5a6366;
  --dd-item-hover: rgba(18, 21, 22, 0.045);
  --dd-icon-bg: #f1f3f4;
  --dd-icon-border: rgba(18, 21, 22, 0.12);
  --dd-icon-fg: #121516;
  --dd-side-bg: linear-gradient(180deg, #f3f5f6 0%, #eaedef 100%);
  --dd-side-border: rgba(18, 21, 22, 0.1);
  --dd-chip-bg: #ffffff;
  --dd-chip-ring: #f0f2f4;
  --dd-cta-bg: #000000;
  --dd-cta-fg: #ffffff;
  --dd-divider: rgba(18, 21, 22, 0.1);
}

/* Invisible hover bridge so moving diagonally from nav link to panel stays open */
#${DROPDOWN_ID}::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -18px;
  height: 18px;
}

#${DROPDOWN_ID}[data-open="true"] {
  opacity: 1;
  pointer-events: auto;
  transform: translate3d(-50%, 0, 0) scale(1);
}

@media (max-width: 809.98px) {
  #${DROPDOWN_ID} {
    display: none !important;
  }
}

#${DROPDOWN_ID} .asc-dd-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

#${DROPDOWN_ID} .asc-dd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

#${DROPDOWN_ID} .asc-dd-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 13px 14px;
  border-radius: 11px;
  border: 1px solid transparent;
  text-decoration: none;
  color: inherit;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

#${DROPDOWN_ID} .asc-dd-item:hover,
#${DROPDOWN_ID} .asc-dd-item:focus-visible {
  background-color: var(--dd-item-hover);
  border-color: var(--dd-side-border);
  transform: translateX(4px);
  outline: none;
}

#${DROPDOWN_ID} .asc-dd-icon {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: var(--dd-icon-bg);
  border: 1px solid var(--dd-icon-border);
  color: var(--dd-icon-fg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin-top: 1px;
  transition:
    border-color 0.24s ease,
    color 0.24s ease,
    background-color 0.24s ease,
    box-shadow 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

#${DROPDOWN_ID} .asc-dd-item:hover .asc-dd-icon,
#${DROPDOWN_ID} .asc-dd-item:focus-visible .asc-dd-icon {
  border-color: var(--dd-title);
  color: var(--dd-title);
  background: rgba(255, 255, 255, 0.08);
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.06), 0 0 18px rgba(229, 233, 234, 0.16);
  transform: scale(1.06);
}

#${DROPDOWN_ID}[data-theme="light"] .asc-dd-item:hover .asc-dd-icon,
#${DROPDOWN_ID}[data-theme="light"] .asc-dd-item:focus-visible .asc-dd-icon {
  background: rgba(18, 21, 22, 0.06);
  box-shadow: 0 0 0 4px rgba(18, 21, 22, 0.05), 0 0 14px rgba(18, 21, 22, 0.1);
}

#${DROPDOWN_ID} .asc-dd-item-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

#${DROPDOWN_ID} .asc-dd-item-title {
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.25;
  color: var(--dd-title);
  letter-spacing: 0em;
}

#${DROPDOWN_ID} .asc-dd-item-desc {
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 12.5px;
  font-weight: 300;
  line-height: 1.45;
  color: var(--dd-desc);
}

#${DROPDOWN_ID} .asc-dd-side {
  background: var(--dd-side-bg);
  border: 1px solid var(--dd-side-border);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  position: relative;
  overflow: hidden;
}

#${DROPDOWN_ID} .asc-dd-side::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 18% 12%, rgba(201, 208, 210, 0.09) 0%, transparent 58%);
  pointer-events: none;
}

#${DROPDOWN_ID}[data-theme="light"] .asc-dd-side::before {
  background: radial-gradient(circle at 18% 12%, rgba(18, 21, 22, 0.05) 0%, transparent 58%);
}

#${DROPDOWN_ID} .asc-dd-side-top {
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  z-index: 1;
}

#${DROPDOWN_ID} .asc-dd-kicker {
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--dd-muted);
}

#${DROPDOWN_ID} .asc-dd-badges {
  display: flex;
  align-items: center;
}

#${DROPDOWN_ID} .asc-dd-badge {
  width: 34px;
  height: 34px;
  padding: 0;
  box-sizing: border-box;
  border-radius: 999px;
  background: var(--dd-chip-bg);
  border: 1px solid var(--dd-icon-border);
  box-shadow: 0 0 0 2px var(--dd-chip-ring);
  color: var(--dd-title);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

#${DROPDOWN_ID} .asc-dd-badge img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}

#${DROPDOWN_ID} .asc-dd-badge + .asc-dd-badge {
  margin-left: -6px;
}

#${DROPDOWN_ID} .asc-dd-side-title {
  margin: 0;
  font-family: "Stack Sans Headline", "Stack Sans Headline Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 19px;
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0em;
  color: var(--dd-title);
}

#${DROPDOWN_ID} .asc-dd-side-desc {
  margin: 0;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 12.8px;
  font-weight: 300;
  line-height: 1.48;
  color: var(--dd-desc);
}

#${DROPDOWN_ID} .asc-dd-cta {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 48px;
  padding: 0 20px;
  border-radius: 8px;
  background: var(--dd-cta-bg);
  color: var(--dd-cta-fg);
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 14.5px;
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  box-sizing: border-box;
  white-space: nowrap;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}

#${DROPDOWN_ID} .asc-dd-cta-roll {
  position: relative;
  display: block;
  overflow: hidden;
  height: 1.2em;
  line-height: 1.2em;
}

#${DROPDOWN_ID} .asc-dd-cta-line,
#${DROPDOWN_ID} .asc-dd-cta-clone {
  display: block;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

#${DROPDOWN_ID} .asc-dd-cta-clone {
  position: absolute;
  left: 0;
  top: 0;
  transform: translateY(115%);
}

#${DROPDOWN_ID} .asc-dd-cta:hover {
  transform: translateY(-2px);
  opacity: 0.94;
}

#${DROPDOWN_ID} .asc-dd-cta:active {
  transform: scale(0.97);
}

#${DROPDOWN_ID} .asc-dd-cta:hover .asc-dd-cta-line {
  transform: translateY(-115%);
}

#${DROPDOWN_ID} .asc-dd-cta:hover .asc-dd-cta-clone {
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  #${DROPDOWN_ID},
  nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"]::after {
    transition: none !important;
  }
}
`;

function buildPanel() {
  const el = document.createElement("div");
  el.id = DROPDOWN_ID;
  el.setAttribute("role", "region");
  el.setAttribute("aria-label", "Services navigation");
  el.setAttribute("data-open", "false");
  el.setAttribute("data-theme", "dark");

  const itemsHtml = SERVICES.map(
    (s) => `
    <a class="asc-dd-item" href="${s.href}">
      <span class="asc-dd-icon">${s.icon}</span>
      <span class="asc-dd-item-body">
        <span class="asc-dd-item-title">${s.title}</span>
        <span class="asc-dd-item-desc">${s.desc}</span>
      </span>
    </a>`,
  ).join("");

  const TEAM_AVATARS = [
    "/assets/avatar-1.png",
    "/assets/avatar-2.png",
    "/assets/avatar-3.png",
    "/assets/avatar-4.png",
  ];

  const stackBadges = TEAM_AVATARS.map(
    (src) => `<span class="asc-dd-badge"><img src="${src}" alt="" loading="eager" decoding="async" /></span>`,
  ).join("");

  el.innerHTML = `
    <div class="asc-dd-left">
      <div class="asc-dd-grid">${itemsHtml}</div>
    </div>
    <div class="asc-dd-side">
      <div class="asc-dd-side-top">
        <span class="asc-dd-kicker">Not sure where to start?</span>
        <div class="asc-dd-badges">${stackBadges}</div>
        <h3 class="asc-dd-side-title">Plan your next digital build</h3>
        <p class="asc-dd-side-desc">Book a 30-min discovery call. We look at what you have and map out what to build first.</p>
      </div>
      <a class="asc-dd-cta" href="/contact">
        <span class="asc-dd-cta-roll"><span class="asc-dd-cta-line">Talk to an expert</span><span class="asc-dd-cta-clone" aria-hidden="true">Talk to an expert</span></span>
      </a>
    </div>`;

  return el;
}

export function initServicesDropdown() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (window.__ascServicesDropdownInit) return;
  window.__ascServicesDropdownInit = true;

  const setup = () => {
    if (!document.body) return;

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = DROPDOWN_CSS;

    let panel = document.getElementById(DROPDOWN_ID);
    if (!panel) {
      panel = buildPanel();
      document.body.appendChild(panel);
    }

    let closeTimer = null;

    const getVisibleNav = () => {
      const navs = document.querySelectorAll("nav.framer-tR7CP");
      for (const n of navs) {
        const rect = n.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) return n;
      }
      return document.querySelector("nav.framer-tR7CP");
    };

    const syncThemeAndPos = () => {
      const nav = getVisibleNav();
      const navName = nav?.getAttribute("data-framer-name") || "";
      const isLight = navName.includes("Light");
      panel.setAttribute("data-theme", isLight ? "light" : "dark");
      if (nav) {
        const r = nav.getBoundingClientRect();
        const topPx = Math.max(58, Math.round(r.bottom + 4));
        panel.style.top = `${topPx}px`;
      }
    };

    const setOpen = (open) => {
      clearTimeout(closeTimer);
      if (open && window.innerWidth < 810) return;
      if (open) syncThemeAndPos();
      panel.setAttribute("data-open", open ? "true" : "false");
      document.documentElement.setAttribute("data-asc-services-open", open ? "true" : "false");
    };

    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => setOpen(false), 160);
    };

    const isTriggerEl = (target) =>
      target instanceof Element &&
      Boolean(target.closest('nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"]'));

    const isMobileTriggerEl = (target) =>
      target instanceof Element &&
      Boolean(target.closest("nav.framer-tR7CP .framer-qupo6v a"));

    const blockTriggerEvent = (e) => {
      if (isTriggerEl(e.target) || isMobileTriggerEl(e.target)) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
        return true;
      }
      return false;
    };

    const neutralizeServiceTriggers = () => {
      document
        .querySelectorAll('nav.framer-tR7CP .framer-3d6qea-container a[aria-label="Services"], nav.framer-tR7CP .framer-qupo6v a')
        .forEach((el) => {
          if (el.hasAttribute("href")) el.removeAttribute("href");
          el.setAttribute("role", "button");
          el.setAttribute("aria-disabled", "true");
        });
    };

    requestAnimationFrame(neutralizeServiceTriggers);
    new MutationObserver(neutralizeServiceTriggers).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });

    document.addEventListener("pointerover", (e) => {
      if (e.pointerType === "touch") return;
      if (isTriggerEl(e.target) || panel.contains(e.target)) {
        setOpen(true);
      }
    });

    document.addEventListener("pointerout", (e) => {
      if (e.pointerType === "touch") return;
      const to = e.relatedTarget;
      if (isTriggerEl(e.target) || panel.contains(e.target)) {
        if (to && (isTriggerEl(to) || panel.contains(to))) return;
        scheduleClose();
      }
    });

    // Block in capture phase so Framer's React #main router never sees clicks on the Services button.
    document.addEventListener("click", blockTriggerEvent, { capture: true });
    document.addEventListener("auxclick", blockTriggerEvent, { capture: true });
    document.addEventListener(
      "keydown",
      (e) => {
        if ((e.key === "Enter" || e.key === " ") && (isTriggerEl(e.target) || isMobileTriggerEl(e.target))) {
          blockTriggerEvent(e);
        }
      },
      { capture: true },
    );

    document.addEventListener("click", (e) => {
      const t = e.target;
      if (panel.contains(t)) {
        const link = t instanceof Element ? t.closest("a") : null;
        if (link) {
          setOpen(false);
        }
        return;
      }
      if (panel.getAttribute("data-open") === "true") {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.getAttribute("data-open") === "true") {
        setOpen(false);
      }
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth < 810) setOpen(false);
        else if (panel.getAttribute("data-open") === "true") syncThemeAndPos();
      },
      { passive: true },
    );

    window.addEventListener("popstate", () => setOpen(false));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
}

initServicesDropdown();
