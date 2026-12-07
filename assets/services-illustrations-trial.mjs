// Theme-matched live UI illustrations for the /service 01-04 grid.
// Built as a local reversible trial module: toggle individual cards (01-04)
// or reset back to bare baseline live via the bottom-left Trial dock,
// or remove the 1-line import in bottom-blur.mjs to uninstall completely.

const STYLE_ID = "asc-svc-trial-style";
const DOCK_ID = "asc-svc-trial-dock";
const STORAGE_KEY = "asc_svc_illustrations_trial_v1";

const CARDS = [
  {
    idx: 0,
    key: "creative",
    num: "01",
    wrapSel: ".framer-11d6a3b",
    lineSel: ".framer-1fjaot6",
    contentSel: ".framer-6balbe",
    title: "Creative Posting",
    tags: ["Visual Systems", "Launch Assets", "Reels & Carousels"],
  },
  {
    idx: 1,
    key: "website",
    num: "02",
    wrapSel: ".framer-1j54zx0",
    lineSel: ".framer-m1tgk8",
    contentSel: ".framer-alu2iq",
    title: "Website Development",
    tags: ["Next.js / Framer", "Motion UI", "99+ Speed"],
  },
  {
    idx: 2,
    key: "app",
    num: "03",
    wrapSel: ".framer-1xyn6p0",
    lineSel: ".framer-uusuxb",
    contentSel: ".framer-1y6j41y",
    title: "App Development",
    tags: ["Web & Mobile", "Realtime APIs", "Production QA"],
  },
  {
    idx: 3,
    key: "product",
    num: "04",
    wrapSel: ".framer-1n71yz5",
    lineSel: ".framer-dha186",
    contentSel: ".framer-b77fnn",
    title: "Product Design",
    tags: ["UX Flows", "Design Tokens", "Prototypes"],
  },
];

const DEFAULT_TRIAL = {
  shell: true,
  creative: true,
  website: true,
  app: true,
  product: true,
};

function loadTrialState() {
  const state = { ...DEFAULT_TRIAL };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      for (const k of Object.keys(state)) {
        if (typeof parsed[k] === "boolean") state[k] = parsed[k];
      }
    }
    const q = new URLSearchParams(window.location.search).get("svc_trial");
    if (q === "off" || q === "baseline") {
      for (const k of Object.keys(state)) state[k] = false;
    } else if (q === "on") {
      for (const k of Object.keys(state)) state[k] = true;
    }
  } catch {}
  return state;
}

const trialState = typeof window !== "undefined" ? loadTrialState() : { ...DEFAULT_TRIAL };

function saveTrialState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trialState));
  } catch {}
}

function isTrialAllowed() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return true;
  return new URLSearchParams(window.location.search).has("svc_trial");
}

const TRIAL_CSS = `
/* Card Bento Shell when enabled on /service */
@media (min-width: 1200px) {
  .framer-sylmfk[data-asc-svc-shell="on"] {
    display: grid !important;
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 20px !important;
    align-items: stretch !important;
  }
}
@media (max-width: 1199.98px) and (min-width: 810px) {
  .framer-sylmfk[data-asc-svc-shell="on"] {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 20px !important;
    align-items: stretch !important;
  }
}
.framer-sylmfk[data-asc-svc-shell="on"] > div {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.032) 0%, rgba(255, 255, 255, 0.01) 100%) !important;
  border: 1px solid rgba(201, 208, 210, 0.14) !important;
  border-radius: 16px !important;
  padding: 20px !important;
  width: 100% !important;
  height: 100% !important;
  box-sizing: border-box !important;
  justify-content: flex-start !important;
  gap: 18px !important;
  transition: border-color 0.25s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] > div:hover {
  border-color: rgba(201, 208, 210, 0.3) !important;
  transform: translateY(-3px);
}
.framer-sylmfk[data-asc-svc-shell="on"] .framer-1fjaot6,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-m1tgk8,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-uusuxb,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-dha186 {
  display: none !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] .framer-6balbe,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-alu2iq,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-1y6j41y,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-b77fnn {
  gap: 10px !important;
  flex: 1 0 auto !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] .framer-6balbe > div,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-alu2iq > div,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-1y6j41y > div,
.framer-sylmfk[data-asc-svc-shell="on"] .framer-b77fnn > div {
  opacity: 1 !important;
  transform: none !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] p.framer-styles-preset-1iu62qj {
  color: rgba(201, 208, 210, 0.56) !important;
  --framer-text-color: rgba(201, 208, 210, 0.56) !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] h3 {
  font-size: clamp(22px, 1.75vw, 27px) !important;
  line-height: 1.15 !important;
  color: #edf1f2 !important;
  --framer-text-color: #edf1f2 !important;
}
.framer-sylmfk[data-asc-svc-shell="on"] p.framer-styles-preset-11q6ylj {
  font-size: 14px !important;
  line-height: 1.55 !important;
  color: rgba(201, 208, 210, 0.72) !important;
  --framer-text-color: rgba(201, 208, 210, 0.72) !important;
}

/* Shared Live Illustration Stage */
.asc-svc-stage {
  position: relative;
  width: 100%;
  height: 158px;
  border-radius: 11px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: radial-gradient(circle at 50% 0%, rgba(201, 208, 210, 0.06), rgba(8, 9, 10, 0.96) 72%);
  background-color: #08090a;
  overflow: hidden;
  padding: 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  user-select: none;
  font-family: "Instrument Sans", "Geist", -apple-system, BlinkMacSystemFont, sans-serif;
}
.asc-svc-stage-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: "Fragment Mono", monospace;
  font-size: 9.5px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(201, 208, 210, 0.56);
}
.asc-svc-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  background: rgba(255, 255, 255, 0.03);
  color: #c9d0d2;
  font-size: 9px;
}
.asc-svc-live-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 6px rgba(74, 222, 128, 0.7);
  animation: asc-svc-pulse 2s ease-in-out infinite;
}
@keyframes asc-svc-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.8); }
}

/* Footer Scope Chips */
.asc-svc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid rgba(201, 208, 210, 0.08);
}
.asc-svc-tag {
  font-family: "Fragment Mono", monospace;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: rgba(201, 208, 210, 0.72);
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: rgba(255, 255, 255, 0.025);
}

/* ── 01 CREATIVE POSTING ── */
.asc-art-creative {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
}
.asc-cr-frame {
  width: 100%;
  height: 104px;
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: #0e1013;
  padding: 10px;
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
  position: relative;
  overflow: hidden;
  transition: border-color 0.25s ease;
}
.asc-cr-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 35%, rgba(201, 208, 210, 0.07) 50%, transparent 65%);
  transform: translateX(-100%);
  animation: asc-cr-sheen 4.4s ease-in-out infinite;
  pointer-events: none;
}
@keyframes asc-cr-sheen {
  0%, 40% { transform: translateX(-120%); }
  75%, 100% { transform: translateX(120%); }
}
.asc-cr-poster {
  width: 74px;
  height: 82px;
  border-radius: 6px;
  background: linear-gradient(145deg, #1b1f24 0%, #090b0d 100%);
  border: 1px solid rgba(201, 208, 210, 0.22);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 7px;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-cr-poster-shape {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1.5px solid #c9d0d2;
  position: relative;
  transition: border-radius 0.35s ease, transform 0.35s ease;
}
.asc-cr-frame[data-mode="1"] .asc-cr-poster-shape {
  border-radius: 4px;
  transform: rotate(45deg) scale(0.85);
}
.asc-cr-frame[data-mode="2"] .asc-cr-poster-shape {
  border-radius: 999px;
  width: 34px;
  height: 14px;
}
.asc-cr-lines {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.asc-cr-line {
  height: 5px;
  border-radius: 3px;
  background: rgba(201, 208, 210, 0.72);
}
.asc-cr-line--sub {
  height: 4px;
  width: 72%;
  background: rgba(201, 208, 210, 0.26);
}
.asc-cr-meta {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.asc-cr-fmt-row {
  display: flex;
  gap: 4px;
}
.asc-cr-fmt {
  font-size: 9.5px;
  font-weight: 600;
  padding: 3px 6px;
  border-radius: 5px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  color: rgba(201, 208, 210, 0.65);
  background: rgba(255, 255, 255, 0.02);
  transition: all 0.2s ease;
}
.asc-cr-fmt[data-active="true"] {
  background: #c9d0d2;
  color: #08090a;
  border-color: #c9d0d2;
}
.asc-cr-swatches {
  display: flex;
  align-items: center;
  gap: 5px;
}
.asc-cr-swatch {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
}
.asc-cr-caption {
  font-size: 10.5px;
  color: rgba(201, 208, 210, 0.62);
}

/* ── 02 WEBSITE DEVELOPMENT ── */
.asc-art-web {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 6px;
  gap: 8px;
}
.asc-web-browser {
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: #0d0f12;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.asc-web-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.asc-web-dots {
  display: inline-flex;
  gap: 3px;
}
.asc-web-dots span {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background: rgba(201, 208, 210, 0.3);
}
.asc-web-url {
  font-family: "Fragment Mono", monospace;
  font-size: 8.5px;
  color: rgba(201, 208, 210, 0.56);
  background: rgba(255, 255, 255, 0.04);
  padding: 2px 7px;
  border-radius: 4px;
}
.asc-web-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 6px;
  height: 38px;
  transition: grid-template-columns 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-web-browser[data-view="mobile"] .asc-web-grid {
  grid-template-columns: 0.65fr 1fr;
}
.asc-web-block {
  border-radius: 5px;
  background: linear-gradient(135deg, rgba(201, 208, 210, 0.14), rgba(201, 208, 210, 0.04));
  border: 1px solid rgba(201, 208, 210, 0.12);
  padding: 6px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.asc-web-bar {
  height: 4px;
  border-radius: 2px;
  background: rgba(201, 208, 210, 0.65);
  width: 72%;
}
.asc-web-bar--short {
  width: 44%;
  background: rgba(201, 208, 210, 0.25);
}
.asc-web-metrics {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 7px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: rgba(255, 255, 255, 0.025);
}
.asc-web-score {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: #edf1f2;
}
.asc-web-score span {
  font-size: 9.5px;
  font-weight: 400;
  color: rgba(201, 208, 210, 0.56);
}
.asc-web-track {
  display: block;
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: rgba(201, 208, 210, 0.14);
  overflow: hidden;
}
.asc-web-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: #c9d0d2;
  transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ── 03 APP DEVELOPMENT ── */
.asc-art-app {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 6px;
  gap: 8px;
}
.asc-app-flow {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  align-items: center;
  padding: 8px 0 4px;
}
.asc-app-flow::before {
  content: "";
  position: absolute;
  left: 16%;
  right: 16%;
  top: 50%;
  height: 1px;
  background: rgba(201, 208, 210, 0.18);
  z-index: 0;
}
.asc-app-node {
  position: relative;
  z-index: 1;
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: #0d0f12;
  padding: 9px 6px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
}
.asc-app-node[data-active="true"] {
  border-color: #c9d0d2;
  background: rgba(201, 208, 210, 0.08);
  transform: translateY(-2px);
}
.asc-app-node-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.5px solid rgba(201, 208, 210, 0.45);
  background: #08090a;
  transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}
.asc-app-node[data-active="true"] .asc-app-node-dot {
  border-color: #4ade80;
  background: #4ade80;
  box-shadow: 0 0 8px rgba(74, 222, 128, 0.65);
}
.asc-app-node-label {
  font-size: 10px;
  font-weight: 500;
  color: rgba(201, 208, 210, 0.86);
}
.asc-app-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 9px;
  border-radius: 7px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: rgba(255, 255, 255, 0.025);
  font-family: "Fragment Mono", monospace;
  font-size: 9.5px;
  color: rgba(201, 208, 210, 0.72);
}

/* ── 04 PRODUCT DESIGN ── */
.asc-art-product {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 6px;
  gap: 8px;
  background-image: radial-gradient(rgba(201, 208, 210, 0.16) 1px, transparent 1px);
  background-size: 12px 12px;
  border-radius: 8px;
  padding: 6px;
}
.asc-pd-canvas {
  position: relative;
  border: 1px dashed rgba(201, 208, 210, 0.38);
  border-radius: 7px;
  background: rgba(13, 15, 18, 0.9);
  padding: 9px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.asc-pd-handle {
  position: absolute;
  width: 5px;
  height: 5px;
  background: #c9d0d2;
  border-radius: 1px;
}
.asc-pd-handle.tl { top: -3px; left: -3px; }
.asc-pd-handle.tr { top: -3px; right: -3px; }
.asc-pd-handle.bl { bottom: -3px; left: -3px; }
.asc-pd-handle.br { bottom: -3px; right: -3px; }
.asc-pd-btn {
  padding: 5px 10px;
  font-size: 10.5px;
  font-weight: 600;
  border-radius: 6px;
  background: #c9d0d2;
  color: #08090a;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-pd-canvas[data-state="1"] .asc-pd-btn {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.18);
}
.asc-pd-canvas[data-state="2"] .asc-pd-btn {
  background: rgba(201, 208, 210, 0.14);
  color: #edf1f2;
  box-shadow: inset 0 0 0 1px rgba(201, 208, 210, 0.45);
}
.asc-pd-specs {
  font-family: "Fragment Mono", monospace;
  font-size: 9px;
  color: rgba(201, 208, 210, 0.62);
}
.asc-pd-chips {
  display: flex;
  gap: 5px;
}
.asc-pd-chip {
  flex: 1;
  text-align: center;
  padding: 4px 5px;
  border-radius: 5px;
  font-size: 9.5px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  background: rgba(8, 9, 10, 0.85);
  color: rgba(201, 208, 210, 0.65);
  transition: all 0.2s ease;
}
.asc-pd-chip[data-active="true"] {
  border-color: #c9d0d2;
  color: #08090a;
  background: #c9d0d2;
  font-weight: 600;
}

/* ── TRIAL CONTROL DOCK (local only) ── */
#${DOCK_ID} {
  position: fixed;
  left: 16px;
  bottom: 16px;
  z-index: 99998;
  font-family: "Instrument Sans", "Geist", -apple-system, BlinkMacSystemFont, sans-serif;
}
#${DOCK_ID} * {
  box-sizing: border-box;
}
#${DOCK_ID} .asc-td-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.2);
  background: rgba(12, 13, 16, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #edf1f2;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
}
#${DOCK_ID} .asc-td-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
}
#${DOCK_ID}[data-active-count="0"] .asc-td-dot {
  background: #8d9496;
}
#${DOCK_ID} .asc-td-panel {
  position: absolute;
  left: 0;
  bottom: 42px;
  width: min(310px, calc(100vw - 32px));
  border-radius: 13px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: rgba(12, 13, 16, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 12px;
  color: #edf1f2;
  display: none;
  box-shadow: 0 20px 46px rgba(0, 0, 0, 0.6);
}
#${DOCK_ID}[data-open="true"] .asc-td-panel {
  display: block;
}
#${DOCK_ID} .asc-td-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(201, 208, 210, 0.12);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
#${DOCK_ID} .asc-td-btns {
  display: flex;
  gap: 6px;
}
#${DOCK_ID} .asc-td-btn {
  border: 1px solid rgba(201, 208, 210, 0.18);
  background: rgba(255, 255, 255, 0.05);
  color: #edf1f2;
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 6px;
  cursor: pointer;
}
#${DOCK_ID} .asc-td-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}
#${DOCK_ID} .asc-td-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
}
#${DOCK_ID} .asc-td-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.08);
  background: rgba(255, 255, 255, 0.02);
  font-size: 12px;
  cursor: pointer;
}
#${DOCK_ID} .asc-td-sw {
  width: 30px;
  height: 17px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
  position: relative;
  flex: none;
}
#${DOCK_ID} .asc-td-sw::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.18s ease;
}
#${DOCK_ID} .asc-td-row[data-on="true"] .asc-td-sw {
  background: #22c55e;
}
#${DOCK_ID} .asc-td-row[data-on="true"] .asc-td-sw::after {
  transform: translateX(13px);
}

@media (max-width: 1199.98px) {
  .framer-sylmfk[data-asc-svc-shell="on"] {
    gap: 20px !important;
  }
}
@media (max-width: 809.98px) {
  .framer-sylmfk[data-asc-svc-shell="on"] > div {
    padding: 16px !important;
  }
}
`;

let creativeStep = 0;
let webMobile = false;
let appStep = 1;
let pdState = 0;
let dockOpen = false;
let timersStarted = false;

function buildStageHtml(key) {
  if (key === "creative") {
    return `
      <div class="asc-svc-stage" data-asc-stage="creative">
        <div class="asc-svc-stage-head">
          <span>Brand Feed</span>
          <span class="asc-svc-live-pill"><span class="asc-svc-live-dot"></span><span>12 Ready</span></span>
        </div>
        <div class="asc-art-creative">
          <div class="asc-cr-frame" data-mode="${creativeStep}">
            <div class="asc-cr-poster">
              <span class="asc-cr-poster-shape"></span>
              <div class="asc-cr-lines">
                <span class="asc-cr-line"></span>
                <span class="asc-cr-line asc-cr-line--sub"></span>
              </div>
            </div>
            <div class="asc-cr-meta">
              <div class="asc-cr-fmt-row">
                <span class="asc-cr-fmt" data-idx="0" data-active="${creativeStep === 0}">Post</span>
                <span class="asc-cr-fmt" data-idx="1" data-active="${creativeStep === 1}">Slide</span>
                <span class="asc-cr-fmt" data-idx="2" data-active="${creativeStep === 2}">Story</span>
              </div>
              <div class="asc-cr-swatches">
                <span class="asc-cr-swatch" style="background:#edf1f2"></span>
                <span class="asc-cr-swatch" style="background:#8d9496"></span>
                <span class="asc-cr-swatch" style="background:#1c2026"></span>
              </div>
              <div class="asc-cr-caption">Consistent grid · On brand</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === "website") {
    return `
      <div class="asc-svc-stage" data-asc-stage="website">
        <div class="asc-svc-stage-head">
          <span>Web Runtime</span>
          <span class="asc-svc-live-pill"><span class="asc-svc-live-dot"></span><span>${webMobile ? "Mobile" : "Desktop"}</span></span>
        </div>
        <div class="asc-art-web">
          <div class="asc-web-browser" data-view="${webMobile ? "mobile" : "desktop"}">
            <div class="asc-web-chrome">
              <span class="asc-web-dots"><span></span><span></span><span></span></span>
              <span class="asc-web-url">asccentify.studio</span>
            </div>
            <div class="asc-web-grid">
              <div class="asc-web-block">
                <span class="asc-web-bar"></span>
                <span class="asc-web-bar asc-web-bar--short"></span>
              </div>
              <div class="asc-web-block">
                <span class="asc-web-bar asc-web-bar--short"></span>
                <span class="asc-web-bar"></span>
              </div>
            </div>
          </div>
          <div class="asc-web-metrics">
            <span class="asc-web-score">${webMobile ? "98" : "100"} <span>Core Web</span></span>
            <span class="asc-web-track"><span class="asc-web-fill" style="width:${webMobile ? "94%" : "99%"}"></span></span>
          </div>
        </div>
      </div>
    `;
  }

  if (key === "app") {
    return `
      <div class="asc-svc-stage" data-asc-stage="app">
        <div class="asc-svc-stage-head">
          <span>App Pipeline</span>
          <span class="asc-svc-live-pill"><span class="asc-svc-live-dot"></span><span>Live Sync</span></span>
        </div>
        <div class="asc-art-app">
          <div class="asc-app-flow">
            <div class="asc-app-node" data-step="0" data-active="${appStep === 0}">
              <span class="asc-app-node-dot"></span>
              <span class="asc-app-node-label">Auth</span>
            </div>
            <div class="asc-app-node" data-step="1" data-active="${appStep === 1}">
              <span class="asc-app-node-dot"></span>
              <span class="asc-app-node-label">API</span>
            </div>
            <div class="asc-app-node" data-step="2" data-active="${appStep === 2}">
              <span class="asc-app-node-dot"></span>
              <span class="asc-app-node-label">Ship</span>
            </div>
          </div>
          <div class="asc-app-status">
            <span>v2.4 · ${["Onboarding flow", "State synced", "iOS & Web live"][appStep]}</span>
            <span>OK</span>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="asc-svc-stage" data-asc-stage="product">
      <div class="asc-svc-stage-head">
        <span>System Tokens</span>
        <span class="asc-svc-live-pill"><span class="asc-svc-live-dot"></span><span>8pt Grid</span></span>
      </div>
      <div class="asc-art-product">
        <div class="asc-pd-canvas" data-state="${pdState}">
          <span class="asc-pd-handle tl"></span>
          <span class="asc-pd-handle tr"></span>
          <span class="asc-pd-handle bl"></span>
          <span class="asc-pd-handle br"></span>
          <span class="asc-pd-btn">Primary CTA</span>
          <span class="asc-pd-specs">R:${[6, 8, 12][pdState]} · ${["Base", "Hover", "Outline"][pdState]}</span>
        </div>
        <div class="asc-pd-chips">
          <span class="asc-pd-chip" data-idx="0" data-active="${pdState === 0}">Default</span>
          <span class="asc-pd-chip" data-idx="1" data-active="${pdState === 1}">Hover</span>
          <span class="asc-pd-chip" data-idx="2" data-active="${pdState === 2}">Outline</span>
        </div>
      </div>
    </div>
  `;
}

function updateDynamicStages() {
  const crStage = document.querySelector('[data-asc-stage="creative"]');
  if (crStage) {
    const frame = crStage.querySelector(".asc-cr-frame");
    if (frame) frame.setAttribute("data-mode", String(creativeStep));
    crStage.querySelectorAll(".asc-cr-fmt").forEach((el, idx) => {
      el.setAttribute("data-active", String(idx === creativeStep));
    });
  }

  const webStage = document.querySelector('[data-asc-stage="website"]');
  if (webStage) {
    const browser = webStage.querySelector(".asc-web-browser");
    if (browser) browser.setAttribute("data-view", webMobile ? "mobile" : "desktop");
    const pill = webStage.querySelector(".asc-svc-live-pill span:last-child");
    if (pill) pill.textContent = webMobile ? "Mobile" : "Desktop";
    const score = webStage.querySelector(".asc-web-score");
    if (score) score.innerHTML = `${webMobile ? "98" : "100"} <span>Core Web</span>`;
    const fill = webStage.querySelector(".asc-web-fill");
    if (fill) fill.style.width = webMobile ? "94%" : "99%";
  }

  const appStage = document.querySelector('[data-asc-stage="app"]');
  if (appStage) {
    appStage.querySelectorAll(".asc-app-node").forEach((el, idx) => {
      el.setAttribute("data-active", String(idx === appStep));
    });
    const st = appStage.querySelector(".asc-app-status span:first-child");
    if (st) st.textContent = `v2.4 · ${["Onboarding flow", "State synced", "iOS & Web live"][appStep]}`;
  }

  const pdStage = document.querySelector('[data-asc-stage="product"]');
  if (pdStage) {
    const canvas = pdStage.querySelector(".asc-pd-canvas");
    if (canvas) canvas.setAttribute("data-state", String(pdState));
    const specs = pdStage.querySelector(".asc-pd-specs");
    if (specs) specs.textContent = `R:${[6, 8, 12][pdState]} · ${["Base", "Hover", "Outline"][pdState]}`;
    pdStage.querySelectorAll(".asc-pd-chip").forEach((el, idx) => {
      el.setAttribute("data-active", String(idx === pdState));
    });
  }
}

function renderDock() {
  if (!isTrialAllowed() || !document.body) return;
  if (window.location.pathname !== "/service") {
    document.getElementById(DOCK_ID)?.remove();
    return;
  }

  const sig = `${dockOpen}-${trialState.shell}-${trialState.creative}-${trialState.website}-${trialState.app}-${trialState.product}`;
  let dock = document.getElementById(DOCK_ID);
  if (dock && dock.dataset.sig === sig) return;
  if (!dock) {
    dock = document.createElement("div");
    dock.id = DOCK_ID;
    document.body.appendChild(dock);
  }
  dock.dataset.sig = sig;

  const count = ["creative", "website", "app", "product"].filter((k) => trialState[k]).length;
  dock.setAttribute("data-open", dockOpen ? "true" : "false");
  dock.setAttribute("data-active-count", String(count));
  dock.innerHTML = "";

  const panel = document.createElement("div");
  panel.className = "asc-td-panel";

  const head = document.createElement("div");
  head.className = "asc-td-head";
  head.innerHTML = `<span>Service Art Trial</span>`;

  const btns = document.createElement("div");
  btns.className = "asc-td-btns";

  const onBtn = document.createElement("button");
  onBtn.type = "button";
  onBtn.className = "asc-td-btn";
  onBtn.textContent = "All On";
  onBtn.addEventListener("click", () => setAllTrial(true));

  const offBtn = document.createElement("button");
  offBtn.type = "button";
  offBtn.className = "asc-td-btn";
  offBtn.textContent = "Rollback";
  offBtn.addEventListener("click", () => setAllTrial(false));

  btns.append(onBtn, offBtn);
  head.appendChild(btns);
  panel.appendChild(head);

  const list = document.createElement("div");
  list.className = "asc-td-list";

  const items = [
    { key: "shell", label: "Bento Card Frames" },
    ...CARDS.map((c) => ({ key: c.key, label: `${c.num} · ${c.title}` })),
  ];

  for (const item of items) {
    const on = Boolean(trialState[item.key]);
    const row = document.createElement("div");
    row.className = "asc-td-row";
    row.setAttribute("data-on", on ? "true" : "false");
    row.setAttribute("data-trial-key", item.key);
    row.innerHTML = `<span>${item.label}</span><span class="asc-td-sw" aria-hidden="true"></span>`;
    row.addEventListener("click", () => {
      trialState[item.key] = !trialState[item.key];
      saveTrialState();
      syncServiceIllustrations();
    });
    list.appendChild(row);
  }
  panel.appendChild(list);

  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "asc-td-pill";
  pill.innerHTML = `<span class="asc-td-dot" aria-hidden="true"></span><span>${
    count === 0 && !trialState.shell ? "Services: Original" : `Trial · ${count}/4 Art`
  }</span>`;
  pill.addEventListener("click", () => {
    dockOpen = !dockOpen;
    renderDock();
  });

  dock.append(panel, pill);
}

function setAllTrial(enabled) {
  for (const k of Object.keys(trialState)) trialState[k] = Boolean(enabled);
  saveTrialState();
  syncServiceIllustrations();
}

function syncServiceIllustrations() {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  if (window.location.pathname !== "/service") {
    document.getElementById(DOCK_ID)?.remove();
    return;
  }

  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = TRIAL_CSS;
    document.head.appendChild(style);
  }

  const grid = document.querySelector(".framer-sylmfk");
  if (!grid) {
    renderDock();
    return;
  }

  const wantShell = Boolean(trialState.shell);
  if ((grid.getAttribute("data-asc-svc-shell") === "on") !== wantShell) {
    grid.setAttribute("data-asc-svc-shell", wantShell ? "on" : "off");
  }

  for (const card of CARDS) {
    const wrap = grid.querySelector(card.wrapSel);
    if (!wrap) continue;

    const wantArt = Boolean(trialState[card.key]);
    const existingStage = wrap.querySelector(`[data-asc-stage="${card.key}"]`);
    const existingTags = wrap.querySelector(`[data-asc-tags="${card.key}"]`);

    if (wantArt) {
      if (!existingStage) {
        const tmp = document.createElement("div");
        tmp.innerHTML = buildStageHtml(card.key);
        const stage = tmp.firstElementChild;
        if (stage) {
          stage.addEventListener("click", () => {
            if (card.key === "creative") creativeStep = (creativeStep + 1) % 3;
            else if (card.key === "website") webMobile = !webMobile;
            else if (card.key === "app") appStep = (appStep + 1) % 3;
            else if (card.key === "product") pdState = (pdState + 1) % 3;
            updateDynamicStages();
          });
          const contentEl = wrap.querySelector(card.contentSel);
          if (contentEl) wrap.insertBefore(stage, contentEl);
          else wrap.prepend(stage);
        }
      }
      if (!existingTags) {
        const tags = document.createElement("div");
        tags.className = "asc-svc-tags";
        tags.setAttribute("data-asc-tags", card.key);
        tags.innerHTML = card.tags.map((t) => `<span class="asc-svc-tag">${t}</span>`).join("");
        wrap.appendChild(tags);
      }
    } else {
      existingStage?.remove();
      existingTags?.remove();
    }
  }

  renderDock();

  if (!timersStarted && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timersStarted = true;
    setInterval(() => {
      if (window.location.pathname !== "/service") return;
      creativeStep = (creativeStep + 1) % 3;
      appStep = (appStep + 1) % 3;
      updateDynamicStages();
    }, 2200);
    setInterval(() => {
      if (window.location.pathname !== "/service") return;
      webMobile = !webMobile;
      pdState = (pdState + 1) % 3;
      updateDynamicStages();
    }, 2900);
  }
}

export function initServicesIllustrationsTrial() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__ascSvcTrialInit) return;
  window.__ascSvcTrialInit = true;

  window.ascServiceTrial = {
    getState: () => ({ ...trialState }),
    setAll: setAllTrial,
    rollback: () => setAllTrial(false),
    toggle: (key) => {
      if (key in trialState) {
        trialState[key] = !trialState[key];
        saveTrialState();
        syncServiceIllustrations();
      }
    },
  };

  const boot = () => {
    syncServiceIllustrations();
    let raf = false;
    const schedule = () => {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        raf = false;
        syncServiceIllustrations();
      });
    };
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("popstate", schedule);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
}

initServicesIllustrationsTrial();
