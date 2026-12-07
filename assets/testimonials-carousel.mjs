// Editorial Testimonials carousel mounted on /contact matching the studio dark theme.
const SECTION_ID = "asc-testimonials-section";
const TRUSTED_ID = "asc-contact-trusted-teams";
const STYLE_ID = "asc-testimonials-style";

// Blank avatar placeholders intentionally left empty until headshots are supplied.
// Note: Prafull Kumar (Founder & CEO, Outsmartt) had no quote text in the provided sheet;
// add `{ name: "Prafull Kumar", role: "Founder & CEO, Outsmartt", quote: "...", avatar: "", logo: "outsmartt" }` once provided.
const TESTIMONIALS = [
  {
    name: "Brajesh Pathak",
    role: "Founder & CEO, Thumbpin",
    quote:
      "No endless back-and-forth, no 40-page decks. They asked the right questions, showed us something good fast, and shipped on time.",
    avatar: "/assets/testimonial-brajesh.jpg",
    logo: "thumbpin",
  },
  {
    name: "Rohit Lakhotia",
    role: "Owner, Scale Engineer",
    quote:
      "We\u2019d built a great product that nobody knew about. Asccentify changed that, without us burning money on ads.",
    avatar: "/assets/testimonial-rohit.jpg",
    logo: "scale",
  },
  {
    name: "Prafull Kumar",
    role: "Founder & CEO, Outsmartt",
    quote: "",
    avatar: "/assets/testimonial-prafull.jpg",
    logo: "outsmartt",
  },
  {
    name: "Sparsh Sharma",
    role: "Owner, Backend Engineer",
    quote:
      "They didn\u2019t just run campaigns and send us reports. They understood the product, found the angle that worked, and kept doubling down on it.",
    avatar: "/assets/testimonial-sparsh.jpg",
    logo: "backend",
  },
];

const TESTI_CSS = `
#${TRUSTED_ID} {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 32px;
  width: 100%;
  margin: 0;
  padding: 56px 0 8px;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${TRUSTED_ID} .trusted-teams-heading {
  margin: 0;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 11px;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
}
#${TRUSTED_ID} .trusted-teams-brands {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: center;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}
#${TRUSTED_ID} .trusted-teams-brand {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  min-width: 0;
  min-height: 58px;
  padding: 0 22px;
}
#${TRUSTED_ID} .trusted-teams-brand + .trusted-teams-brand {
  border-left: 1px solid var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(200, 207, 209, 0.16));
}
#${TRUSTED_ID} .trusted-teams-outsmartt {
  position: relative;
  overflow: hidden;
  width: min(100%, 210px);
  aspect-ratio: 1006 / 148;
}
#${TRUSTED_ID} .trusted-teams-outsmartt img {
  position: absolute;
  width: 127.2366%;
  max-width: none;
  height: auto;
  left: -13.7177%;
  top: -382.4324%;
  display: block;
  -webkit-mask-image: url(/assets/trusted-outsmartt.png);
  mask-image: url(/assets/trusted-outsmartt.png);
  mask-mode: luminance;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}
#${TRUSTED_ID} .trusted-teams-thumbpin {
  position: relative;
  overflow: visible;
  width: min(100%, 195px);
  aspect-ratio: 178 / 18;
  flex: none;
}
#${TRUSTED_ID} .trusted-teams-thumbpin img {
  position: absolute;
  width: 120.2247%;
  max-width: none;
  height: auto;
  left: -14.6067%;
  top: -83.3333%;
  display: block;
  -webkit-mask-image: url(/assets/trusted-thumbpin-wordmark.png);
  mask-image: url(/assets/trusted-thumbpin-wordmark.png);
  mask-mode: luminance;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}
#${TRUSTED_ID} .trusted-teams-thumbpin::after {
  content: "";
  position: absolute;
  pointer-events: none;
  left: 97.7528%;
  top: 72.2222%;
  width: 2.2472%;
  height: 27.7778%;
  background: linear-gradient(135deg, #ffb0b6 0%, #ff4c5d 38%, #db2037 100%);
  box-shadow: 0 0 4px rgba(255, 55, 80, 0.85), 0 0 10px rgba(255, 40, 65, 0.5);
}
#${TRUSTED_ID} .trusted-teams-scale {
  position: relative;
  width: min(100%, 210px);
  aspect-ratio: 330 / 41;
  flex: none;
}
#${TRUSTED_ID} .trusted-teams-loopcv {
  position: relative;
  width: min(100%, 134px);
  aspect-ratio: 911 / 246;
  flex: none;
}
#${TRUSTED_ID} .trusted-teams-scale img,
#${TRUSTED_ID} .trusted-teams-loopcv img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
@media (max-width: 1199px) and (min-width: 810px) {
  #${TRUSTED_ID} .trusted-teams-brand { padding: 0 14px; min-height: 52px; }
  #${TRUSTED_ID} .trusted-teams-outsmartt { width: min(100%, 155px); }
  #${TRUSTED_ID} .trusted-teams-thumbpin { width: min(100%, 148px); }
  #${TRUSTED_ID} .trusted-teams-scale { width: min(100%, 160px); }
  #${TRUSTED_ID} .trusted-teams-loopcv { width: min(100%, 106px); }
}
@media (max-width: 809.98px) {
  #${TRUSTED_ID} { gap: 26px; padding: 40px 0 8px; }
  #${TRUSTED_ID} .trusted-teams-heading { font-size: 10px; letter-spacing: 0.08em; }
  #${TRUSTED_ID} .trusted-teams-brands { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 28px; }
  #${TRUSTED_ID} .trusted-teams-brand { padding: 0 10px; min-height: 50px; }
  #${TRUSTED_ID} .trusted-teams-brand + .trusted-teams-brand { border-left: none; }
  #${TRUSTED_ID} .trusted-teams-brand:nth-child(even) { border-left: 1px solid var(--token-f73340a2-29c6-4e1e-9122-76db6b3c3c9b, rgba(200, 207, 209, 0.16)); }
  #${TRUSTED_ID} .trusted-teams-outsmartt { width: min(100%, 126px); }
  #${TRUSTED_ID} .trusted-teams-thumbpin { width: min(100%, 126px); }
  #${TRUSTED_ID} .trusted-teams-scale { width: min(100%, 138px); }
  #${TRUSTED_ID} .trusted-teams-loopcv { width: min(100%, 94px); }
}

#${SECTION_ID} {
  display: flex;
  flex-direction: column;
  gap: 36px;
  width: 100%;
  padding: 40px 0 16px;
  box-sizing: border-box;
}
#${SECTION_ID} .asc-testi-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
}
#${SECTION_ID} .asc-testi-titlewrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
#${SECTION_ID} .asc-testi-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-testi-heading {
  margin: 0;
  font-family: "Stack Sans Headline", "Stack Sans Headline Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: clamp(32px, 3.8vw, 54px);
  font-weight: 200;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-testi-controls {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
}
#${SECTION_ID} .asc-testi-btn {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.22);
  background: rgba(201, 208, 210, 0.05);
  color: #c9d0d2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
#${SECTION_ID} .asc-testi-btn:hover,
#${SECTION_ID} .asc-testi-btn:focus-visible {
  background: #c9d0d2;
  border-color: #c9d0d2;
  color: #090b0c;
  outline: none;
}
#${SECTION_ID} .asc-testi-btn:active {
  transform: scale(0.94);
}
#${SECTION_ID} .asc-testi-viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
}
#${SECTION_ID} .asc-testi-track {
  display: flex;
  gap: 18px;
  will-change: transform;
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}
#${SECTION_ID} .asc-testi-track.asc-no-anim {
  transition: none !important;
}
#${SECTION_ID} .asc-testi-card {
  flex: 0 0 calc((100% - 18px) / 2);
  min-width: 0;
  overflow: hidden;
  box-sizing: border-box;
  background: #08090a;
  border: 1px solid rgba(201, 208, 210, 0.14);
  border-radius: 14px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  transition: border-color 0.24s ease;
}
#${SECTION_ID} .asc-testi-card:hover {
  border-color: rgba(201, 208, 210, 0.28);
}
#${SECTION_ID} .asc-testi-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid rgba(201, 208, 210, 0.1);
}
#${SECTION_ID} .asc-testi-person {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
#${SECTION_ID} .asc-testi-stack {
  display: inline-flex;
  align-items: center;
  flex: none;
}
#${SECTION_ID} .asc-testi-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #101214;
  border: 1px solid rgba(201, 208, 210, 0.22);
  box-sizing: border-box;
  flex: none;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
#${SECTION_ID} .asc-testi-avatar[data-avatar-placeholder="blank"] {
  border: 1px dashed rgba(201, 208, 210, 0.22);
}
#${SECTION_ID} .asc-testi-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
#${SECTION_ID} .asc-testi-logo-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  margin-left: -13px;
  flex: none;
  overflow: hidden;
  position: relative;
  z-index: 2;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2.5px solid #08090a;
  user-select: none;
  pointer-events: none;
}
#${SECTION_ID} .asc-testi-logo-circle[data-logo-placeholder="blank"] {
  background: #101214;
  box-shadow: inset 0 0 0 1px rgba(201, 208, 210, 0.2);
}
#${SECTION_ID} .asc-testi-logo--thumbpin {
  background: #ffffff;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}
#${SECTION_ID} .asc-testi-thumbpin-dot {
  width: 14px;
  height: 14px;
  border-radius: 2px;
  background: #e51924;
  display: block;
}
#${SECTION_ID} .asc-testi-logo--scale {
  background: #000000;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
  color: #ffffff;
}
#${SECTION_ID} .asc-testi-logo--outsmartt {
  background: #11221b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  color: #ffffff;
}
#${SECTION_ID} .asc-testi-logo--backend {
  background: #ffffff;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}
#${SECTION_ID} .asc-testi-backend {
  display: inline-flex;
  align-items: center;
  gap: 1.5px;
  font-family: "Stack Sans Text", "Inter", sans-serif;
  line-height: 1;
}
#${SECTION_ID} .asc-testi-backend-box {
  width: 15px;
  height: 18px;
  border-radius: 3px;
  background: #353739;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11.5px;
  font-weight: 800;
  color: #ffffff;
}
#${SECTION_ID} .asc-testi-backend-e {
  font-size: 12px;
  font-weight: 800;
  color: #353739;
  letter-spacing: -0.03em;
}
#${SECTION_ID} .asc-testi-names {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
#${SECTION_ID} .asc-testi-name {
  margin: 0;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.25;
  color: #e5e9ea;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#${SECTION_ID} .asc-testi-role {
  margin: 0;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 13px;
  font-weight: 300;
  line-height: 1.3;
  color: #8d9496;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#${SECTION_ID} .asc-testi-quote {
  margin: 0;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 16.5px;
  font-weight: 300;
  line-height: 1.62;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-testi-quote--empty {
  min-height: 78px;
}
#${SECTION_ID} .asc-testi-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
#${SECTION_ID} .asc-testi-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(201, 208, 210, 0.24);
  cursor: pointer;
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
}
#${SECTION_ID} .asc-testi-dot[aria-selected="true"] {
  width: 24px;
  background: #c9d0d2;
}

@media (max-width: 1199.98px) and (min-width: 810px) {
  #${SECTION_ID} .asc-testi-card {
    flex: 0 0 calc((100% - 18px) / 2);
  }
}

@media (max-width: 809.98px) {
  #${SECTION_ID} {
    gap: 24px;
    padding: 40px 0 8px;
  }
  #${SECTION_ID} .asc-testi-head {
    align-items: center;
  }
  #${SECTION_ID} .asc-testi-viewport {
    -webkit-mask-image: none;
    mask-image: none;
  }
  #${SECTION_ID} .asc-testi-card {
    flex: 0 0 88%;
    padding: 20px;
  }
  #${SECTION_ID} .asc-testi-person {
    gap: 10px;
  }
  #${SECTION_ID} .asc-testi-avatar,
  #${SECTION_ID} .asc-testi-logo-circle {
    width: 38px;
    height: 38px;
  }
  #${SECTION_ID} .asc-testi-logo-circle {
    margin-left: -11px;
    border-width: 2px;
  }
  #${SECTION_ID} .asc-testi-btn {
    width: 38px;
    height: 38px;
  }
}

@media (prefers-reduced-motion: reduce) {
  #${SECTION_ID} .asc-testi-track {
    transition: none !important;
  }
}
`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLogoCircle(kind) {
  if (kind === "thumbpin") {
    return `<div class="asc-testi-logo-circle asc-testi-logo--thumbpin" aria-label="Thumbpin"><span class="asc-testi-thumbpin-dot"></span></div>`;
  }
  if (kind === "scale") {
    return `<div class="asc-testi-logo-circle asc-testi-logo--scale" aria-label="Scale Engineer"><svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="5" y="2" width="9" height="3"/><rect x="11" y="5" width="3" height="6"/><rect x="8" y="5" width="3" height="3"/><rect x="5" y="8" width="3" height="3"/><rect x="2" y="11" width="3" height="3"/></svg></div>`;
  }
  if (kind === "outsmartt") {
    return `<div class="asc-testi-logo-circle asc-testi-logo--outsmartt" aria-label="OutSmartt"><svg width="21" height="21" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="3.8" cy="10" r="1.9" fill="currentColor"/><circle cx="11.8" cy="10" r="4.9" stroke="currentColor" stroke-width="2.2"/></svg></div>`;
  }
  if (kind === "backend") {
    return `<div class="asc-testi-logo-circle asc-testi-logo--backend" aria-label="Backend Engineer"><span class="asc-testi-backend"><span class="asc-testi-backend-box">B</span><span class="asc-testi-backend-e">e.</span></span></div>`;
  }
  return `<div class="asc-testi-logo-circle" data-logo-placeholder="blank"></div>`;
}

function buildTrustedSection() {
  const sec = document.createElement("section");
  sec.id = TRUSTED_ID;
  sec.className = "trusted-teams";
  sec.setAttribute("aria-label", "Trusted by teams we've worked with");
  sec.innerHTML = `
    <h2 class="trusted-teams-heading">TRUSTED BY TEAMS WE'VE WORKED WITH</h2>
    <div class="trusted-teams-brands">
      <div class="trusted-teams-brand"><div class="trusted-teams-outsmartt"><img src="/assets/trusted-outsmartt.png" alt="OutSmartt" loading="eager" decoding="async" /></div></div>
      <div class="trusted-teams-brand"><div class="trusted-teams-thumbpin"><img src="/assets/trusted-thumbpin-wordmark.png" alt="Thumbpin" loading="eager" decoding="async" /></div></div>
      <div class="trusted-teams-brand"><div class="trusted-teams-scale"><img src="/assets/trusted-scale-engineer.png" alt="Scale Engineer" loading="eager" decoding="async" /></div></div>
      <div class="trusted-teams-brand"><div class="trusted-teams-loopcv"><img src="/assets/trusted-loopcv.png" alt="LoopCV" loading="eager" decoding="async" /></div></div>
    </div>
  `;
  return sec;
}

function buildSection() {
  const N = TESTIMONIALS.length;
  // Triple track so prev/next steps loop seamlessly in either direction
  const items = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  const cardsHtml = items
    .map((item, idx) => {
      const avatarInner = item.avatar
        ? `<img src="${escapeHtml(item.avatar)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" />`
        : "";
      const quoteHtml = item.quote
        ? `<p class="asc-testi-quote">\u201c${escapeHtml(item.quote)}\u201d</p>`
        : `<div class="asc-testi-quote asc-testi-quote--empty" aria-hidden="true"></div>`;
      return `
      <article class="asc-testi-card" data-real-idx="${idx % N}">
        ${quoteHtml}
        <div class="asc-testi-meta">
          <div class="asc-testi-person">
            <div class="asc-testi-stack" aria-hidden="true">
              <div class="asc-testi-avatar" data-avatar-placeholder="${item.avatar ? "filled" : "blank"}">${avatarInner}</div>
              ${renderLogoCircle(item.logo)}
            </div>
            <div class="asc-testi-names">
              <h3 class="asc-testi-name">${escapeHtml(item.name)}</h3>
              <p class="asc-testi-role">${escapeHtml(item.role)}</p>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  const dotsHtml = TESTIMONIALS.map(
    (item, idx) =>
      `<button class="asc-testi-dot" type="button" data-dot-idx="${idx}" aria-label="Show testimonial ${idx + 1} (${escapeHtml(item.name)})" aria-selected="${idx === 0 ? "true" : "false"}"></button>`,
  ).join("");

  const sec = document.createElement("section");
  sec.id = SECTION_ID;
  sec.setAttribute("data-framer-name", "Testimonials");
  sec.setAttribute("aria-label", "Client testimonials");
  sec.innerHTML = `
    <div class="asc-testi-head">
      <div class="asc-testi-titlewrap">
        <p class="asc-testi-kicker">Testimonial</p>
        <h2 class="asc-testi-heading">What companies <span>think about us</span></h2>
      </div>
      <div class="asc-testi-controls">
        <button class="asc-testi-btn" type="button" data-dir="-1" aria-label="Previous testimonial">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5 5.5 8 10 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button class="asc-testi-btn" type="button" data-dir="1" aria-label="Next testimonial">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
    <div class="asc-testi-viewport">
      <div class="asc-testi-track">${cardsHtml}</div>
    </div>
    <div class="asc-testi-dots" role="tablist" aria-label="Testimonial slides">${dotsHtml}</div>
  `;

  return sec;
}

function wireCarousel(sec) {
  const N = TESTIMONIALS.length;
  const track = sec.querySelector(".asc-testi-track");
  const dots = [...sec.querySelectorAll(".asc-testi-dot")];
  const cards = [...sec.querySelectorAll(".asc-testi-card")];
  let trackIdx = N; // Start at middle copy so backward & forward slide cleanly
  let paused = false;

  const render = (animate = true) => {
    const targetCard = cards[trackIdx];
    if (!targetCard || !cards[0]) return;
    const offsetPx = targetCard.offsetLeft - cards[0].offsetLeft;
    track.classList.toggle("asc-no-anim", !animate);
    track.style.transform = `translate3d(${-offsetPx}px, 0, 0)`;
    const active = ((trackIdx % N) + N) % N;
    dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === active)));
  };

  const normalizeLoop = () => {
    if (trackIdx >= 2 * N) {
      trackIdx -= N;
      render(false);
    } else if (trackIdx < N) {
      trackIdx += N;
      render(false);
    }
  };

  track.addEventListener("transitionend", normalizeLoop);

  const stepTo = (delta) => {
    // Snap inside safe window first in case rapid clicks occurred before transitionend
    if (trackIdx >= 2 * N || trackIdx < N) normalizeLoop();
    void track.offsetWidth;
    trackIdx += delta;
    render(true);
  };

  sec.querySelectorAll(".asc-testi-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.getAttribute("data-dir") || 1);
      stepTo(dir);
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetReal = Number(dot.getAttribute("data-dot-idx") || 0);
      normalizeLoop();
      void track.offsetWidth;
      trackIdx = N + targetReal;
      render(true);
    });
  });

  // Basic touch swipe support on mobile
  let touchStartX = null;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0]?.clientX ?? null;
      paused = true;
    },
    { passive: true },
  );
  track.addEventListener(
    "touchend",
    (e) => {
      const endX = e.changedTouches[0]?.clientX ?? null;
      if (touchStartX !== null && endX !== null) {
        const dx = endX - touchStartX;
        if (Math.abs(dx) > 36) stepTo(dx < 0 ? 1 : -1);
      }
      touchStartX = null;
      paused = false;
    },
    { passive: true },
  );

  const viewport = sec.querySelector(".asc-testi-viewport");
  if (viewport) {
    viewport.addEventListener("mouseenter", () => {
      paused = true;
    });
    viewport.addEventListener("mouseleave", () => {
      paused = false;
    });
  }

  requestAnimationFrame(() => render(false));
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => render(false)).observe(sec);
  }
  window.addEventListener("resize", () => render(false), { passive: true });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(() => {
      if (!paused && sec.isConnected) stepTo(1);
    }, 2800);
  }
}

export function initTestimonialsCarousel() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (window.__ascTestimonialsInit) return;
  window.__ascTestimonialsInit = true;

  const ensureMounted = () => {
    if (!document.head || !document.body) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = TESTI_CSS;
      document.head.appendChild(style);
    }

    const callExpect = document.querySelector(".asc-call-expect");
    if (!callExpect) return;

    if (!document.getElementById(TRUSTED_ID)) {
      callExpect.insertAdjacentElement("afterend", buildTrustedSection());
    }

    const anchor = document.getElementById(TRUSTED_ID) || callExpect;
    if (!document.getElementById(SECTION_ID)) {
      const sec = buildSection();
      anchor.insertAdjacentElement("afterend", sec);
      wireCarousel(sec);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureMounted, { once: true });
  } else {
    ensureMounted();
  }

  new MutationObserver(ensureMounted).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

initTestimonialsCarousel();
