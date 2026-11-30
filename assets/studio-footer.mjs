import { C as initReactRuntime, d as h } from "./react.B4lOa1lM.mjs";

initReactRuntime();

const EMAIL = "enquiry@asccentify-studio.com";
const GMAIL_BASE =
  "https://mail.google.com/mail/?view=cm&fs=1&to=enquiry@asccentify-studio.com";

const observedFooters = new WeakSet();
const wiredMenus = new WeakSet();

function runTypewriter(labelEl, delayMs = 0, stepMs = 55) {
  if (!labelEl) return;
  const fullText = labelEl.dataset.ascText || labelEl.textContent || "";
  if (!fullText) return;
  labelEl.dataset.ascText = fullText;

  if (labelEl._ascTyping) return;
  labelEl._ascTyping = true;

  // Preserve exact width/height so nothing jumps while typing
  labelEl.innerHTML = "";
  const sizer = document.createElement("span");
  sizer.style.visibility = "hidden";
  sizer.textContent = fullText;

  const live = document.createElement("span");
  live.className = "asc-type-live";

  const cursor = document.createElement("span");
  cursor.className = "asc-type-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.textContent = "_";

  live.appendChild(document.createTextNode(""));
  live.appendChild(cursor);
  labelEl.appendChild(sizer);
  labelEl.appendChild(live);

  let idx = 0;
  let timer = null;
  const textNode = live.firstChild;

  const start = () => {
    timer = setInterval(() => {
      if (!labelEl.isConnected) {
        clearInterval(timer);
        labelEl._ascTyping = false;
        return;
      }
      idx++;
      textNode.nodeValue = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        clearInterval(timer);
        setTimeout(() => {
          cursor.classList.add("is-done");
          labelEl._ascTyping = false;
        }, 320);
      }
    }, stepMs);
  };

  if (delayMs > 0) {
    setTimeout(start, delayMs);
  } else {
    start();
  }
}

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

  const labels = Array.from(footerEl.querySelectorAll(".asc-footer-label"));
  for (const lbl of labels) {
    const parent = lbl.closest(".asc-footer-col, .asc-footer-inquiry");
    if (parent && !parent._ascHoverWired) {
      parent._ascHoverWired = true;
      parent.addEventListener("mouseenter", () => {
        runTypewriter(lbl, 0, 115);
      });
    }
  }

  const triggerAll = () => {
    footerEl.setAttribute("data-asc-visible", "true");
    labels.forEach((lbl, i) => runTypewriter(lbl, 620 + i * 240, 135));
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

function mountEmailMenu(wrapEl) {
  if (!wrapEl || wiredMenus.has(wrapEl) || typeof document === "undefined") return;
  wiredMenus.add(wrapEl);

  const trigger = wrapEl.querySelector("[data-asc-email-trigger]");
  const menu = wrapEl.querySelector("[data-asc-email-menu]");
  const copyBtn = wrapEl.querySelector("[data-asc-copy-email]");
  const copyLabel = wrapEl.querySelector("[data-asc-copy-label]");
  if (!trigger || !menu) return;

  const setOpen = (open) => {
    wrapEl.setAttribute("data-open", open ? "true" : "false");
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  };

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isOpen = wrapEl.getAttribute("data-open") === "true";
    setOpen(!isOpen);
  });

  if (copyBtn && copyLabel) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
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
      copyLabel.textContent = "Copied \u2713";
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyLabel.textContent = "Copy email";
        setOpen(false);
      }, 1100);
    });
  }

  document.addEventListener("click", (e) => {
    if (!wrapEl.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

const FOOTER_CSS = `
.asc-footer {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  border-top: 1px solid var(--asc-footer-border);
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
  gap: 16px;
  text-decoration: none;
  width: fit-content;
  transition: opacity 0.25s ease;
}
.asc-footer-logo:hover {
  opacity: 0.85;
}
.asc-footer-logo img {
  width: 58px;
  height: 43px;
  object-fit: contain;
  display: block;
}
.asc-footer-wordmark {
  font-family: "Asccentify Wordmark", "Stack Sans Text", sans-serif;
  font-weight: 600;
  font-size: clamp(1.75rem, 2.75vw, 2.65rem);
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

/* ── Email Dropdown Trigger & Menu ── */
.asc-email-wrap {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
}
.asc-footer-email-big {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 0 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: "Stack Sans Headline", "Stack Sans Headline Placeholder", "Inter", sans-serif;
  font-weight: 300;
  font-size: clamp(1.25rem, 2vw, 1.85rem);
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
.asc-footer-email-big:hover::after,
.asc-email-wrap[data-open="true"] .asc-footer-email-big::after {
  transform: scaleX(1);
  opacity: 1;
}
.asc-footer-email-chevron {
  display: inline-block;
  font-size: 0.62em;
  opacity: 0.65;
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-email-wrap[data-open="true"] .asc-footer-email-chevron {
  transform: rotate(180deg);
  opacity: 1;
}
.asc-footer-email-big--dark {
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
.asc-footer-email-big--dark:hover,
.asc-email-wrap[data-open="true"] .asc-footer-email-big--dark {
  color: var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff);
}
.asc-footer-email-big--light {
  color: var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000);
}
.asc-footer-email-big--light:hover,
.asc-email-wrap[data-open="true"] .asc-footer-email-big--light {
  color: var(--token-095b07f5-0eeb-4dec-b4e4-b400a5a02e21, #687679);
}

.asc-email-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 10px;
  min-width: 215px;
  padding: 0;
  background: transparent;
  border: none;
  box-shadow: none;
  perspective: 420px;
  transform-style: preserve-3d;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 40;
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0.5s;
}
/* Invisible hover bridge so cursor can travel cleanly into boxes */
.asc-email-menu::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -12px;
  height: 12px;
}
.asc-email-wrap:hover .asc-email-menu,
.asc-email-wrap:focus-within .asc-email-menu,
.asc-email-wrap[data-open="true"] .asc-email-menu {
  visibility: visible;
  pointer-events: auto;
}
.asc-email-wrap:hover .asc-footer-email-big::after,
.asc-email-wrap:focus-within .asc-footer-email-big::after {
  transform: scaleX(1);
  opacity: 1;
}
.asc-email-wrap:hover .asc-footer-email-chevron,
.asc-email-wrap:focus-within .asc-footer-email-chevron {
  transform: rotate(180deg);
  opacity: 1;
}
.asc-email-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 8px;
  border: 1px solid var(--asc-menu-border);
  background: var(--asc-menu-bg);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.48);
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.82);
  font-weight: 300;
  line-height: 1.3;
  text-decoration: none;
  text-align: left;
  cursor: pointer;
  color: var(--asc-menu-item);
  opacity: 0;
  transform-origin: top center;
  backface-visibility: hidden;
  transform: rotateX(-95deg);
  filter: brightness(0.65);
  transition:
    opacity 0.14s ease 0ms,
    transform 0.56s cubic-bezier(0.22, 1.24, 0.36, 1) 0ms,
    filter 0.48s ease 0ms,
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}
.asc-email-wrap:hover .asc-email-menu-item,
.asc-email-wrap:focus-within .asc-email-menu-item,
.asc-email-wrap[data-open="true"] .asc-email-menu-item {
  opacity: 1;
  transform: rotateX(0deg);
  filter: brightness(1);
}
.asc-email-wrap:hover .asc-email-menu-item:nth-child(1),
.asc-email-wrap:focus-within .asc-email-menu-item:nth-child(1),
.asc-email-wrap[data-open="true"] .asc-email-menu-item:nth-child(1) {
  transition-delay: 20ms, 20ms, 20ms, 0ms, 0ms, 0ms;
}
.asc-email-wrap:hover .asc-email-menu-item:nth-child(2),
.asc-email-wrap:focus-within .asc-email-menu-item:nth-child(2),
.asc-email-wrap[data-open="true"] .asc-email-menu-item:nth-child(2) {
  transition-delay: 280ms, 280ms, 280ms, 0ms, 0ms, 0ms;
}
.asc-email-menu-item:hover {
  background-color: var(--asc-menu-hover-bg);
  border-color: var(--asc-menu-hover-fg);
  color: var(--asc-menu-hover-fg);
}
.asc-email-menu-tag {
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.55;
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
  position: relative;
  margin: 0;
  padding-bottom: 10px;
  width: fit-content;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.78);
  font-weight: 400;
  letter-spacing: 0.22em;
  line-height: 1.2;
  text-transform: uppercase;
  transition:
    letter-spacing 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-label::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background-color: currentColor;
  opacity: 0.22;
  transform: scaleX(1);
  transform-origin: left center;
  transition:
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.58s,
    opacity 0.3s ease;
}
.asc-footer[data-asc-anim="true"] .asc-footer-label::after {
  transform: scaleX(0);
}
.asc-footer[data-asc-visible="true"] .asc-footer-label::after {
  transform: scaleX(1);
}
.asc-footer-col:hover .asc-footer-label,
.asc-footer-inquiry:hover .asc-footer-label {
  letter-spacing: 0.28em;
  transform: translateX(2px);
}
.asc-footer-col:hover .asc-footer-label::after,
.asc-footer-inquiry:hover .asc-footer-label::after {
  opacity: 0.75;
}
.asc-type-live {
  position: absolute;
  left: 0;
  top: 0;
  white-space: nowrap;
}
.asc-type-cursor {
  display: inline-block;
  margin-left: 2px;
  opacity: 0.9;
  animation: asc-blink 0.6s steps(2, start) infinite;
}
.asc-type-cursor.is-done {
  opacity: 0;
  animation: none;
  transition: opacity 0.25s ease;
}
@keyframes asc-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
.asc-footer-list {
  display: flex;
  flex-direction: column;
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

.asc-footer-list:hover .asc-footer-link {
  opacity: 0.42 !important;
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
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-link-clone {
  position: absolute;
  left: 0;
  top: 0;
  display: block;
  transform: translateY(105%);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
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
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  flex-wrap: wrap;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", "Inter", sans-serif;
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.76);
  font-weight: 300;
  line-height: 1.4;
}
.asc-footer-meta-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 24px;
}
.asc-footer-legal-link {
  font-size: calc(var(--framer-root-font-size, 1rem) * 0.76);
}
.asc-footer-top-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
  border: none;
  background: transparent;
  color: var(--asc-top-btn-fg);
  cursor: pointer;
  transition: color 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-footer-top-btn:hover {
  color: var(--asc-top-btn-hover-fg);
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
  .asc-footer-inquiry,
  .asc-email-wrap {
    align-items: flex-start;
  }
  .asc-footer-email-big {
    text-align: left;
  }
  .asc-email-menu {
    right: auto;
    left: 0;
    transform-origin: top left;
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
    flex-direction: column;
    align-items: flex-start;
  }
  .asc-footer-meta-links {
    gap: 8px 20px;
  }
}
`;

function RollLink({ href, label, className, target, rel }) {
  const props = { className, href };
  if (target) props.target = target;
  if (rel) props.rel = rel;
  return h(
    "a",
    props,
    h("span", { className: "asc-footer-link-text" }, label),
    h("span", { className: "asc-footer-link-clone", "aria-hidden": "true" }, label)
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
        menuBg: "#ffffff",
        menuBorder: "rgba(0, 0, 0, 0.14)",
        menuItem: "#000000",
        menuHoverBg: "rgba(0, 0, 0, 0.06)",
        menuHoverFg: "#000000",
        topBtnFg: "#687679",
        topBtnBorder: "rgba(0, 0, 0, 0.16)",
        topBtnHoverFg: "#000000",
        topBtnHoverBorder: "rgba(0, 0, 0, 0.45)",
        topBtnHoverBg: "rgba(0, 0, 0, 0.04)",
      }
    : {
        bg: "var(--token-89b67f64-c980-4093-a59b-826aca646ff7, #000000)",
        heading: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
        body: "var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, #8d9496)",
        muted: "var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, #8d9496)",
        border: "var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(201, 208, 210, 0.32))",
        subdivider: "rgba(201, 208, 210, 0.14)",
        menuBg: "#000000",
        menuBorder: "var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(201, 208, 210, 0.32))",
        menuItem: "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2)",
        menuHoverBg: "rgba(201, 208, 210, 0.08)",
        menuHoverFg: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
        topBtnFg: "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2)",
        topBtnBorder: "var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(201, 208, 210, 0.24))",
        topBtnHoverFg: "var(--token-a95c7b0f-3d02-4bfd-a1a4-044fa7647703, #ffffff)",
        topBtnHoverBorder: "rgba(255, 255, 255, 0.55)",
        topBtnHoverBg: "rgba(201, 208, 210, 0.08)",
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
        "--asc-menu-bg": palette.menuBg,
        "--asc-menu-border": palette.menuBorder,
        "--asc-menu-item": palette.menuItem,
        "--asc-menu-hover-bg": palette.menuHoverBg,
        "--asc-menu-hover-fg": palette.menuHoverFg,
        "--asc-top-btn-fg": palette.topBtnFg,
        "--asc-top-btn-border": palette.topBtnBorder,
        "--asc-top-btn-hover-fg": palette.topBtnHoverFg,
        "--asc-top-btn-hover-border": palette.topBtnHoverBorder,
        "--asc-top-btn-hover-bg": palette.topBtnHoverBg,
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
            h("img", {
              src: "/assets/asccentify-logo.png",
              alt: "",
              width: 58,
              height: 43,
              style: isLight ? { filter: "brightness(0)" } : undefined,
            }),
            h(
              "span",
              { className: "asc-footer-wordmark", style: { color: palette.heading } },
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
            { className: "asc-email-wrap", ref: mountEmailMenu, "data-open": "false" },
            h(
              "button",
              {
                type: "button",
                className: emailBigClass,
                "data-asc-email-trigger": "true",
                "aria-haspopup": "menu",
                "aria-expanded": "false",
              },
              h("span", null, EMAIL),
              h("span", { className: "asc-footer-email-chevron", "aria-hidden": "true" }, "\u25BE")
            ),
            h(
              "div",
              { className: "asc-email-menu", role: "menu", "data-asc-email-menu": "true" },
              h(
                "a",
                {
                  className: "asc-email-menu-item",
                  role: "menuitem",
                  href: GMAIL_BASE,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                h("span", null, "Mail"),
                h("span", { className: "asc-email-menu-tag" }, "\u2197")
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "asc-email-menu-item",
                  role: "menuitem",
                  "data-asc-copy-email": "true",
                },
                h("span", { "data-asc-copy-label": "true" }, "Copy email"),
                h("span", { className: "asc-email-menu-tag" }, "COPY")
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
            h(RollLink, { className: linkClass, href: "/service", label: "Creative Posting" }),
            h(RollLink, { className: linkClass, href: "/service", label: "Website Development" }),
            h(RollLink, { className: linkClass, href: "/service", label: "App Development" }),
            h(RollLink, { className: linkClass, href: "/service", label: "Product Design" })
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
            h(RollLink, { className: linkClass, href: "/contact", label: "Book a call \u2192" }),
            h(RollLink, { className: linkClass, href: "/work/index", label: "Project Index" })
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
              href: "/pp",
              label: "Privacy Policy",
            }),
            h(RollLink, {
              className: `${linkClass} asc-footer-legal-link`,
              href: "/terms",
              label: "Terms & Conditions",
            })
          )
        )
      )
    )
  );
}
