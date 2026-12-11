import { C as initReactRuntime, d as h } from "./react.B4lOa1lM.mjs";

initReactRuntime();

const EMAIL = "enquiry@asccentify-studio.com";
const GMAIL_BASE =
  "https://mail.google.com/mail/?view=cm&fs=1&to=enquiry@asccentify-studio.com";

const observedFooters = new WeakSet();
const wiredCopyBtns = new WeakSet();

function mountFooterReveal(footerEl) {
  if (!footerEl || observedFooters.has(footerEl)) return;
  observedFooters.add(footerEl);

  if (
    typeof window === "undefined" ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    footerEl.setAttribute("data-asc-visible", "true");
    return;
  }

  const triggerAll = () => {
    footerEl.setAttribute("data-asc-visible", "true");
  };

  const rect = footerEl.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.65) {
    triggerAll();
    return;
  }

  footerEl.setAttribute("data-asc-anim", "true");
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          triggerAll();
          io.disconnect();
          break;
        }
      }
    },
    { threshold: 0.08 }
  );
  io.observe(footerEl);
}

function mountCopyButton(btnEl) {
  if (!btnEl || wiredCopyBtns.has(btnEl) || typeof document === "undefined") return;
  wiredCopyBtns.add(btnEl);

  let resetTimer = null;
  btnEl.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btnEl.setAttribute("data-copied", "true");
    btnEl.setAttribute("aria-label", "Copied email address");
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      btnEl.setAttribute("data-copied", "false");
      btnEl.setAttribute("aria-label", "Copy email address");
    }, 1400);
  });
}

const FOOTER_CSS = `
.asc-footer {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  border-top: none;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  position: relative;
  overflow-x: clip;
}
.asc-footer *,
.asc-footer *::before,
.asc-footer *::after {
  box-sizing: border-box;
}
.asc-footer-inner {
  width: 100%;
  max-width: 2560px;
  margin: 0 auto;
  padding: 64px 80px 36px;
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* ── Scroll Reveal Stagger ── */
.asc-footer[data-asc-anim="true"] .asc-reveal {
  opacity: 0;
  transform: translateY(28px);
  filter: blur(4px);
}
.asc-footer .asc-reveal {
  transition:
    opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.78s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.78s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer[data-asc-visible="true"] .asc-reveal {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}
.asc-footer[data-asc-anim="true"] .asc-footer-divider {
  transform: scaleX(0);
  transform-origin: left center;
}
.asc-footer .asc-footer-divider {
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.25s;
}
.asc-footer[data-asc-visible="true"] .asc-footer-divider {
  transform: scaleX(1);
}
.asc-footer .asc-reveal-1 { transition-delay: 0ms; }
.asc-footer .asc-reveal-2 { transition-delay: 90ms; }
.asc-footer .asc-reveal-3 { transition-delay: 170ms; }
.asc-footer .asc-reveal-4 { transition-delay: 250ms; }
.asc-footer .asc-reveal-5 { transition-delay: 330ms; }

@media (prefers-reduced-motion: reduce) {
  .asc-footer .asc-reveal,
  .asc-footer .asc-footer-divider {
    opacity: 1 !important;
    transform: none !important;
    filter: none !important;
    transition: none !important;
  }
}

/* ── Top Band: Brand Identity + Direct Inquiry ── */
.asc-footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px 64px;
  padding-bottom: 36px;
  border-bottom: 1px solid var(--asc-footer-subdivider);
  flex-wrap: wrap;
}
.asc-footer-anchor {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}
.asc-footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  width: fit-content;
  transition: opacity 0.25s ease;
}
.asc-footer-logo:hover {
  opacity: 0.85;
}
.asc-footer-logo img {
  width: 44px;
  height: 44px;
  object-fit: contain;
  display: block;
}
.asc-footer-wordmark {
  font-family: "Asccentify Wordmark", "Stack Sans Text", sans-serif;
  font-weight: 600;
  font-size: clamp(1.55rem, 2.25vw, 2.05rem);
  line-height: 1;
  letter-spacing: -0.025em;
  white-space: nowrap;
}
.asc-footer-sub {
  margin: 0;
  max-width: 34ch;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.82);
  font-weight: 300;
  line-height: 1.55;
  letter-spacing: 0;
}
.asc-footer-inquiry {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  min-width: 0;
}

/* ── Direct Email Link + Copy Icon ── */
.asc-email-row {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.asc-footer-email-big {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0 0 6px;
  text-decoration: none;
  font-family: "Stack Sans Headline", "Stack Sans Headline Placeholder", "Inter", sans-serif;
  font-weight: 300;
  font-size: clamp(1.08rem, 1.45vw, 1.42rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-align: right;
  transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-email-big::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0.32);
  transform-origin: left center;
  opacity: 0.45;
  transition:
    transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-email-big:hover::after {
  transform: scaleX(1);
  opacity: 1;
}
.asc-footer-email-big--dark {
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
.asc-footer-email-big--dark:hover {
  color: var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff);
}
.asc-footer-email-big--light {
  color: var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000);
}
.asc-footer-email-big--light:hover {
  color: var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679);
}
.asc-copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  margin-bottom: 4px;
  border: none;
  background: transparent;
  color: var(--asc-copy-fg);
  cursor: pointer;
  opacity: 0.7;
  transition:
    color 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-copy-btn:hover {
  color: var(--asc-copy-hover-fg);
  opacity: 1;
  transform: scale(1.08);
}
.asc-copy-btn svg {
  width: 17px;
  height: 17px;
  display: block;
}
.asc-copy-btn .asc-icon-check {
  display: none;
}
.asc-copy-btn[data-copied="true"] {
  color: var(--asc-copy-hover-fg);
  opacity: 1;
}
.asc-copy-btn[data-copied="true"] .asc-icon-copy {
  display: none;
}
.asc-copy-btn[data-copied="true"] .asc-icon-check {
  display: block;
}

/* ── Middle Band: 3 Columns + Right-Corner Location ── */
.asc-footer-nav {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  column-gap: clamp(32px, 5vw, 88px);
  row-gap: 36px;
  padding: 44px 0 48px;
  align-items: start;
}
.asc-footer-col {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}
.asc-footer-label {
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--asc-footer-subdivider);
  width: fit-content;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.78);
  font-weight: 400;
  letter-spacing: 0.22em;
  line-height: 1.2;
  text-transform: uppercase;
}
.asc-footer-list {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

/* ── Framer Dual-Layer Vertical Roll-Up Link Animation ── */
.asc-footer-link {
  position: relative;
  display: inline-block;
  overflow: hidden;
  text-decoration: none;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.94);
  font-weight: 300;
  line-height: 1.4;
  letter-spacing: 0;
  width: fit-content;
  white-space: nowrap;
  transition:
    opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer[data-asc-anim="true"] .asc-footer-list .asc-footer-link {
  opacity: 0;
  transform: translateY(-14px);
}
.asc-footer[data-asc-visible="true"] .asc-footer-list .asc-footer-link {
  opacity: 1;
  transform: translateY(0);
}
.asc-footer[data-asc-visible="true"] .asc-footer-list .asc-footer-link:nth-child(1) { transition-delay: 0.58s; }
.asc-footer[data-asc-visible="true"] .asc-footer-list .asc-footer-link:nth-child(2) { transition-delay: 0.70s; }
.asc-footer[data-asc-visible="true"] .asc-footer-list .asc-footer-link:nth-child(3) { transition-delay: 0.82s; }
.asc-footer[data-asc-visible="true"] .asc-footer-list .asc-footer-link:nth-child(4) { transition-delay: 0.94s; }

.asc-footer-list:has(.asc-footer-link:hover) .asc-footer-link:not(:hover) {
  opacity: 0.35 !important;
  transition-delay: 0ms !important;
  transition-duration: 0.25s !important;
}
.asc-footer-list .asc-footer-link:hover {
  opacity: 1 !important;
  transition-delay: 0ms !important;
  transition-duration: 0.25s !important;
}
.asc-footer-link-text {
  display: block;
  transition: transform 0.58s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-link-clone {
  position: absolute;
  left: 0;
  top: 0;
  display: block;
  transform: translateY(105%);
  transition: transform 0.58s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-link-inner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.asc-footer-social-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  display: block;
}
.asc-footer-link:hover .asc-footer-link-text {
  transform: translateY(-105%);
}
.asc-footer-link:hover .asc-footer-link-clone {
  transform: translateY(0);
}
.asc-footer-link--dark .asc-footer-link-text {
  color: rgba(201, 208, 210, 0.68);
}
.asc-footer-link--dark .asc-footer-link-clone {
  color: var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff);
}
.asc-footer-link--light .asc-footer-link-text {
  color: var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000);
}
.asc-footer-link--light .asc-footer-link-clone {
  color: var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679);
}

.asc-footer-location-corner {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  align-self: stretch;
  text-align: right;
  gap: 20px;
  padding-bottom: 2px;
}
.asc-footer-location-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}
.asc-footer-based-in {
  margin: 0;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.62);
  font-weight: 400;
  letter-spacing: 0.2em;
  line-height: 1.2;
  text-transform: uppercase;
}
.asc-footer-location {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  cursor: pointer;
  font-family: "Stack Sans Headline", "Stack Sans Text", "Inter", sans-serif;
  font-size: clamp(1.05rem, 1.45vw, 1.38rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  white-space: nowrap;
  transition:
    color 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-location:hover {
  transform: translateY(-1px);
}
.asc-footer-location--dark:hover {
  color: var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff) !important;
}
.asc-footer-location--light:hover {
  color: var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679) !important;
}
.asc-footer-compass {
  width: 1em;
  height: 1em;
  flex-shrink: 0;
  opacity: 0.85;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-location:hover .asc-footer-compass {
  transform: rotate(35deg);
}

/* ── Bottom Bar ── */
.asc-footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.asc-footer-divider {
  width: 100%;
  height: 1px;
  background-color: var(--asc-footer-subdivider);
}
.asc-footer-meta {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px 24px;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.76);
  font-weight: 300;
  line-height: 1.4;
}
.asc-footer-meta-links {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px 24px;
}
.asc-footer-ventures {
  justify-self: end;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.76);
  font-weight: 300;
  letter-spacing: 0;
  text-transform: uppercase;
  white-space: nowrap;
}
.asc-footer-legal-link {
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.76);
}
.asc-footer-top-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.14);
  border-radius: 9999px;
  background: #ffffff;
  color: #000000;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-top-btn:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-2px);
}
.asc-footer-top-arrow {
  width: 20px;
  height: 20px;
  display: block;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes asc-arrow-jump {
  0%, 100% { transform: translateY(0); }
  35% { transform: translateY(-6px); }
  55% { transform: translateY(-1px); }
  75% { transform: translateY(-4px); }
}
.asc-footer[data-asc-visible="true"] .asc-footer-top-arrow {
  animation: asc-arrow-jump 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.72s 2;
}
.asc-footer-top-btn:hover .asc-footer-top-arrow {
  animation: asc-arrow-jump 0.85s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

/* ── Responsive ── */
@media (max-width: 1599.98px) and (min-width: 1200px) {
  .asc-footer-inner {
    padding: 56px 48px 32px;
  }
  .asc-footer-top {
    padding-bottom: 40px;
  }
  .asc-footer-nav {
    padding: 38px 0 42px;
    column-gap: 48px;
  }
}

@media (max-width: 1199.98px) {
  .asc-footer-inner {
    padding: 48px 40px 28px;
  }
  .asc-footer-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 28px;
    padding-bottom: 36px;
  }
  .asc-footer-inquiry {
    align-items: flex-start;
  }
  .asc-footer-email-big {
    text-align: left;
  }
  .asc-footer-nav {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 34px 0 38px;
    column-gap: 32px;
  }
  .asc-footer-location-corner,
  .asc-footer-location-meta {
    grid-column: 1 / -1;
    align-items: flex-start;
    justify-content: flex-start;
    text-align: left;
  }
}

@media (max-width: 809.98px) {
  .asc-footer-inner {
    padding: 40px 24px 28px;
  }
  .asc-footer-top {
    padding-bottom: 32px;
    gap: 24px;
  }
  .asc-footer-email-big {
    font-size: 1.15rem;
    word-break: break-all;
  }
  .asc-footer-nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 20px;
    row-gap: 28px;
    padding: 28px 0 32px;
  }
  .asc-footer-col-connect {
    grid-column: 1 / -1;
  }
  .asc-footer-location-corner,
  .asc-footer-location-meta {
    grid-column: 1 / -1;
    align-items: flex-start;
    justify-content: flex-start;
    text-align: left;
  }
  .asc-footer-link {
    white-space: normal;
  }
  .asc-footer-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .asc-footer-meta-links {
    justify-content: flex-start;
    gap: 8px 20px;
  }
  .asc-footer-ventures {
    justify-self: start;
  }
}
`;

function InstagramIcon() {
  return h(
    "svg",
    {
      className: "asc-footer-social-icon",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.6",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    h("rect", { x: "2.5", y: "2.5", width: "19", height: "19", rx: "5", ry: "5" }),
    h("circle", { cx: "12", cy: "12", r: "4.2" }),
    h("circle", { cx: "17.5", cy: "6.5", r: "0.9", fill: "currentColor", stroke: "none" })
  );
}

function LinkedInIcon() {
  return h(
    "svg",
    {
      className: "asc-footer-social-icon",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true",
    },
    h("path", {
      d: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
    })
  );
}

function RollLink({ href, label, icon = null, className, target, rel }) {
  const props = { className, href };
  if (target) props.target = target;
  if (rel) props.rel = rel;
  const content = icon
    ? h("span", { className: "asc-footer-link-inner" }, icon, label)
    : label;
  return h(
    "a",
    props,
    h("span", { className: "asc-footer-link-text" }, content),
    h("span", { className: "asc-footer-link-clone", "aria-hidden": "true" }, content)
  );
}

export function StudioFooter({ isLight = false, style = {} }) {
  const linkClass = `asc-footer-link ${isLight ? "asc-footer-link--light" : "asc-footer-link--dark"}`;
  const emailBigClass = `asc-footer-email-big ${isLight ? "asc-footer-email-big--light" : "asc-footer-email-big--dark"}`;

  const palette = isLight
    ? {
        bg: "#ffffff",
        heading: "var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000)",
        body: "var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000)",
        muted: "var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679)",
        border: "rgba(0, 0, 0, 0.14)",
        subdivider: "rgba(0, 0, 0, 0.09)",
        copyFg: "var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679)",
        copyHoverFg: "var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000)",
        topBtnFg: "#687679",
        topBtnHoverFg: "#000000",
      }
    : {
        bg: "var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000)",
        heading: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
        body: "var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, #8d9496)",
        muted: "var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, #8d9496)",
        border: "var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(201, 208, 210, 0.32))",
        subdivider: "rgba(201, 208, 210, 0.14)",
        copyFg: "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2)",
        copyHoverFg: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
        topBtnFg: "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2)",
        topBtnHoverFg: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
      };

  return h(
    "footer",
    {
      className: "asc-footer",
      ref: mountFooterReveal,
      "data-framer-name": isLight ? "Desktop / Light" : "Desktop / Dark",
      style: {
        "--asc-footer-border": palette.border,
        "--asc-footer-subdivider": palette.subdivider,
        "--asc-copy-fg": palette.copyFg,
        "--asc-copy-hover-fg": palette.copyHoverFg,
        "--asc-top-btn-fg": palette.topBtnFg,
        "--asc-top-btn-hover-fg": palette.topBtnHoverFg,
        color: palette.body,
        backgroundColor: palette.bg,
        ...style,
      },
    },
    h("style", { dangerouslySetInnerHTML: { __html: FOOTER_CSS } }),
    h(
      "div",
      { className: "asc-footer-inner" },
      /* Top row: Brand + Direct Email Dropdown */
      h(
        "div",
        { className: "asc-footer-top asc-reveal asc-reveal-1" },
        h(
          "div",
          { className: "asc-footer-anchor" },
          h(
            "a",
            { className: "asc-footer-logo", href: "/", "aria-label": "Asccentify Studio home" },
            h(
              "span",
              {
                className: "asc-footer-wordmark",
                style: {
                  color: isLight
                    ? palette.heading
                    : "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2)",
                },
              },
              "Asccentify Studio"
            )
          )
        ),
        h(
          "div",
          { className: "asc-footer-inquiry" },
          h("p", { className: "asc-footer-label", style: { color: palette.heading } }, "Direct Inquiry"),
          h(
            "div",
            { className: "asc-email-row" },
            h(
              "a",
              {
                className: emailBigClass,
                href: GMAIL_BASE,
                target: "_blank",
                rel: "noopener noreferrer",
              },
              EMAIL
            ),
            h(
              "button",
              {
                type: "button",
                className: "asc-copy-btn",
                ref: mountCopyButton,
                "data-copied": "false",
                "aria-label": "Copy email address",
                title: "Copy email address",
              },
              h(
                "svg",
                {
                  className: "asc-icon-copy",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.75",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                },
                h("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                h("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
              ),
              h(
                "svg",
                {
                  className: "asc-icon-check",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                },
                h("polyline", { points: "20 6 9 17 4 12" })
              )
            )
          )
        )
      ),

      /* Middle row: 3 navigation columns */
      h(
        "nav",
        { className: "asc-footer-nav", "aria-label": "Footer navigation" },
        h(
          "div",
          { className: "asc-footer-col asc-reveal asc-reveal-2" },
          h("p", { className: "asc-footer-label", style: { color: palette.heading } }, "Services"),
          h(
            "div",
            { className: "asc-footer-list" },
            h(RollLink, { className: linkClass, href: "/creative-posting", label: "Creative Posting" }),
            h(RollLink, { className: linkClass, href: "/website-development", label: "Website Development" }),
            h(RollLink, { className: linkClass, href: "/app-development", label: "App Development" }),
            h(RollLink, { className: linkClass, href: "/product-design", label: "Product Design" })
          )
        ),
        h(
          "div",
          { className: "asc-footer-col asc-reveal asc-reveal-3" },
          h("p", { className: "asc-footer-label", style: { color: palette.heading } }, "Studio"),
          h(
            "div",
            { className: "asc-footer-list" },
            h(RollLink, { className: linkClass, href: "/", label: "Home" }),
            h(RollLink, { className: linkClass, href: "/work", label: "Work" }),
            h(RollLink, { className: linkClass, href: "/about", label: "About" }),
            h(RollLink, { className: linkClass, href: "/contact", label: "Contact" })
          )
        ),
        h(
          "div",
          { className: "asc-footer-col asc-footer-col-connect asc-reveal asc-reveal-4" },
          h("p", { className: "asc-footer-label", style: { color: palette.heading } }, "Connect"),
          h(
            "div",
            { className: "asc-footer-list" },
            h(RollLink, {
              className: linkClass,
              href: "https://www.instagram.com/asccentify.studio",
              label: "Instagram",
              icon: h(InstagramIcon),
              target: "_blank",
              rel: "noopener noreferrer",
            }),
            h(RollLink, {
              className: linkClass,
              href: "https://www.linkedin.com/company/asccentify-studio/",
              label: "LinkedIn",
              icon: h(LinkedInIcon),
              target: "_blank",
              rel: "noopener noreferrer",
            })
          )
        ),
        h(
          "div",
          { className: "asc-footer-location-corner asc-reveal asc-reveal-4" },
          h(
            "button",
            {
              type: "button",
              className: "asc-footer-top-btn",
              onClick: () => {
                if (typeof window !== "undefined") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              },
              "aria-label": "Back to top",
            },
            h(
              "svg",
              {
                className: "asc-footer-top-arrow",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.8",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
              },
              h("line", { x1: "12", y1: "19", x2: "12", y2: "5" }),
              h("polyline", { points: "5 12 12 5 19 12" })
            )
          ),
          h(
            "div",
            { className: "asc-footer-location-meta" },
            h("p", { className: "asc-footer-based-in", style: { color: palette.muted } }, "Based in"),
            h(
              "a",
              {
                className: `asc-footer-location ${isLight ? "asc-footer-location--light" : "asc-footer-location--dark"}`,
                href: "https://www.google.com/maps/search/?api=1&query=Gurugram%2C+Haryana%2C+India",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "View Gurugram, India on Google Maps",
                style: { color: palette.heading },
              },
              h(
                "svg",
                {
                  className: "asc-footer-compass",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                },
                h("circle", { cx: "12", cy: "12", r: "10" }),
                h("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" })
              ),
              h("span", null, "Gurugram, India")
            )
          )
        )
      ),

      /* Bottom row: Divider & Copyright */
      h(
        "div",
        { className: "asc-footer-bottom asc-reveal asc-reveal-5" },
        h("div", { className: "asc-footer-divider" }),
        h(
          "div",
          { className: "asc-footer-meta", style: { color: palette.muted } },
          h("span", null, "\u00A9 2026 Asccentify Studio. All rights reserved."),
          h(
            "div",
            { className: "asc-footer-meta-links" },
            h(RollLink, {
              className: `${linkClass} asc-footer-legal-link`,
              href: "/privacy-policy",
              label: "Privacy Policy",
            }),
            h(RollLink, {
              className: `${linkClass} asc-footer-legal-link`,
              href: "/terms-conditions",
              label: "Terms & Conditions",
            })
          ),
          h("span", { className: "asc-footer-ventures" }, "SR VENTURES")
        )
      )
    )
  );
}
