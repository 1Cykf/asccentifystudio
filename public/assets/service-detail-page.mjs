import {
  C as initReactRuntime,
  N as ReactFragment,
  T as useLayoutEffect,
  g as useState,
  k as useContext,
  l as jsxs,
  o as jsx,
  p as forwardRef,
  s as initJsxRuntime,
  v as useEffect,
  y as useRef,
} from "/assets/react.B4lOa1lM.mjs";
import {
  H as initFramer,
  ct as useIsOnFramerCanvas,
  ft as useRouter,
  it as useCurrentRoute,
  lt as useLocaleInfo,
} from "/assets/framer.Cma68-54.mjs";
import { SERVICE_PAGES, SERVICE_LIST } from "/assets/service-detail-data.mjs";

initJsxRuntime();
initFramer();
initReactRuntime();

const DETAIL_STYLE_ID = "asc-svc-detail-style";

const DETAIL_CSS = `
.asc-sd-root {
  width: 100%;
  min-height: 100vh;
  background: #000000;
  color: #edf1f2;
  padding: 132px 48px 72px;
  box-sizing: border-box;
  font-family: "Stack Sans Text", "Instrument Sans", -apple-system, BlinkMacSystemFont, sans-serif;
}
.asc-sd-inner {
  width: 100%;
  max-width: 1329px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 88px;
}
.asc-sd-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 48px;
  align-items: center;
}
.asc-sd-copy {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}
.asc-sd-kicker {
  margin: 0;
  font-family: "Fragment Mono", monospace;
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #c9d0d2;
}
.asc-sd-h1 {
  margin: 0;
  font-family: "Stack Sans Headline", "Stack Sans Text", sans-serif;
  font-size: clamp(38px, 4.4vw, 64px);
  font-weight: 300;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: #f2f5f6;
}
.asc-sd-lead {
  margin: 0;
  font-size: clamp(16px, 1.35vw, 19px);
  line-height: 1.62;
  color: rgba(201, 208, 210, 0.82);
  max-width: 54ch;
}
.asc-sd-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.asc-sd-tag {
  font-family: "Fragment Mono", monospace;
  font-size: 11px;
  letter-spacing: 0.05em;
  color: #c9d0d2;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.18);
  background: rgba(255, 255, 255, 0.03);
}
.asc-sd-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 6px;
}
.asc-sd-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  background: #c9d0d2;
  color: #08090a;
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}
.asc-sd-cta:hover {
  transform: translateY(-2px);
  opacity: 0.94;
}
.asc-sd-turnaround {
  font-family: "Fragment Mono", monospace;
  font-size: 11.5px;
  letter-spacing: 0.06em;
  color: rgba(201, 208, 210, 0.62);
}

/* Live Obsidian Hero Illustration Card */
.asc-sd-stage-card {
  width: 100%;
  border-radius: 18px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.038) 0%, rgba(255, 255, 255, 0.01) 100%);
  background-color: #07080a;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.24s ease;
}
.asc-sd-stage-card:hover {
  border-color: rgba(201, 208, 210, 0.34);
}
.asc-sd-stage-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: "Fragment Mono", monospace;
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(201, 208, 210, 0.56);
}
.asc-sd-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: rgba(255, 255, 255, 0.035);
  color: #edf1f2;
  font-size: 10px;
}
.asc-sd-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px rgba(74, 222, 128, 0.72);
}
.asc-sd-stage-body {
  min-height: 196px;
  border-radius: 12px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: #0c0e11;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.asc-sd-stage-hint {
  font-family: "Fragment Mono", monospace;
  font-size: 10px;
  letter-spacing: 0.06em;
  color: rgba(201, 208, 210, 0.45);
  display: flex;
  justify-content: space-between;
}

/* Creative Posting Live Art */
.asc-sd-cr-grid {
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  flex: 1;
}
.asc-sd-cr-canvas {
  width: 112px;
  height: 132px;
  border-radius: 10px;
  border: 1px solid rgba(201, 208, 210, 0.22);
  background: linear-gradient(155deg, #1b1f25 0%, #090b0e 100%);
  padding: 12px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.asc-sd-cr-shape {
  width: 34px;
  height: 34px;
  border: 1.8px solid #edf1f2;
  border-radius: 50%;
  transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-sd-cr-shape[data-mode="1"] {
  border-radius: 6px;
  transform: rotate(45deg) scale(0.84);
}
.asc-sd-cr-shape[data-mode="2"] {
  border-radius: 999px;
  width: 48px;
  height: 18px;
}
.asc-sd-cr-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.asc-sd-cr-bar {
  height: 6px;
  border-radius: 3px;
  background: rgba(201, 208, 210, 0.78);
}
.asc-sd-cr-bar--s {
  width: 68%;
  background: rgba(201, 208, 210, 0.3);
}
.asc-sd-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.asc-sd-chip {
  font-size: 11px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: rgba(255, 255, 255, 0.03);
  color: rgba(201, 208, 210, 0.75);
  transition: all 0.2s ease;
}
.asc-sd-chip[data-active="true"] {
  background: #c9d0d2;
  border-color: #c9d0d2;
  color: #08090a;
  font-weight: 600;
}

/* Website Development Live Art */
.asc-sd-web-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(201, 208, 210, 0.1);
}
.asc-sd-web-dots {
  display: inline-flex;
  gap: 5px;
}
.asc-sd-web-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(201, 208, 210, 0.34);
}
.asc-sd-web-cols {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 10px;
  height: 82px;
  transition: grid-template-columns 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.asc-sd-web-cols[data-view="mobile"] {
  grid-template-columns: 0.65fr 1.35fr;
}
.asc-sd-web-panel {
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  background: linear-gradient(135deg, rgba(201, 208, 210, 0.12), rgba(201, 208, 210, 0.02));
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.asc-sd-web-meter {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: #edf1f2;
}
.asc-sd-web-track {
  display: block;
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background: rgba(201, 208, 210, 0.14);
  overflow: hidden;
}
.asc-sd-web-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: #c9d0d2;
  transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

/* App Development Live Art */
.asc-sd-app-nodes {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  align-items: center;
  margin: 12px 0;
}
.asc-sd-app-node {
  border-radius: 10px;
  border: 1px solid rgba(201, 208, 210, 0.16);
  background: #08090a;
  padding: 14px 8px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.25s ease;
}
.asc-sd-app-node[data-active="true"] {
  border-color: #c9d0d2;
  background: rgba(201, 208, 210, 0.08);
  transform: translateY(-2px);
}
.asc-sd-app-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1.5px solid rgba(201, 208, 210, 0.45);
  background: #08090a;
  transition: all 0.25s ease;
}
.asc-sd-app-node[data-active="true"] .asc-sd-app-dot {
  border-color: #4ade80;
  background: #4ade80;
  box-shadow: 0 0 8px rgba(74, 222, 128, 0.72);
}
.asc-sd-app-status {
  display: flex;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(201, 208, 210, 0.12);
  background: rgba(255, 255, 255, 0.03);
  font-family: "Fragment Mono", monospace;
  font-size: 11px;
  color: rgba(201, 208, 210, 0.8);
}

/* Product Design Live Art */
.asc-sd-pd-stage {
  flex: 1;
  background-image: radial-gradient(rgba(201, 208, 210, 0.16) 1px, transparent 1px);
  background-size: 14px 14px;
  border-radius: 9px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}
.asc-sd-pd-frame {
  position: relative;
  border: 1px dashed rgba(201, 208, 210, 0.42);
  border-radius: 8px;
  background: rgba(12, 14, 17, 0.92);
  padding: 16px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.asc-sd-pd-h {
  position: absolute;
  width: 6px;
  height: 6px;
  background: #c9d0d2;
  border-radius: 1px;
}
.asc-sd-pd-h.tl { top: -3.5px; left: -3.5px; }
.asc-sd-pd-h.tr { top: -3.5px; right: -3.5px; }
.asc-sd-pd-h.bl { bottom: -3.5px; left: -3.5px; }
.asc-sd-pd-h.br { bottom: -3.5px; right: -3.5px; }
.asc-sd-pd-btn {
  padding: 7px 14px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  background: #c9d0d2;
  color: #08090a;
  transition: all 0.25s ease;
}
.asc-sd-pd-frame[data-state="1"] .asc-sd-pd-btn {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(255, 255, 255, 0.2);
}
.asc-sd-pd-frame[data-state="2"] .asc-sd-pd-btn {
  background: rgba(201, 208, 210, 0.14);
  color: #edf1f2;
  box-shadow: inset 0 0 0 1px rgba(201, 208, 210, 0.48);
}

/* Section Headers */
.asc-sd-divider {
  width: 100%;
  height: 1px;
  background: rgba(201, 208, 210, 0.12);
}
.asc-sd-sec-head {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}
.asc-sd-sec-title {
  margin: 0;
  font-size: clamp(26px, 2.6vw, 38px);
  font-weight: 300;
  letter-spacing: -0.02em;
  color: #f2f5f6;
}
.asc-sd-bento {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.asc-sd-card {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.008) 100%);
  border: 1px solid rgba(201, 208, 210, 0.13);
  border-radius: 15px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.24s ease, transform 0.24s ease;
}
.asc-sd-card:hover {
  border-color: rgba(201, 208, 210, 0.28);
  transform: translateY(-2px);
}
.asc-sd-card-num {
  font-family: "Fragment Mono", monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: rgba(201, 208, 210, 0.5);
}
.asc-sd-card h3 {
  margin: 0;
  font-size: 19px;
  font-weight: 400;
  line-height: 1.25;
  color: #edf1f2;
}
.asc-sd-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.58;
  color: rgba(201, 208, 210, 0.72);
}

/* Process Row */
.asc-sd-process {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}
.asc-sd-step {
  border-top: 1px solid rgba(201, 208, 210, 0.18);
  padding-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.asc-sd-step h4 {
  margin: 0;
  font-size: 17px;
  font-weight: 400;
  color: #edf1f2;
}
.asc-sd-step p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(201, 208, 210, 0.68);
}

/* Explore Other Services */
.asc-sd-others {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.asc-sd-other-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border-radius: 13px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  background: rgba(255, 255, 255, 0.02);
  text-decoration: none;
  color: #edf1f2;
  transition: border-color 0.22s ease, background 0.22s ease, transform 0.22s ease;
}
.asc-sd-other-link:hover {
  border-color: rgba(201, 208, 210, 0.34);
  background: rgba(255, 255, 255, 0.05);
  transform: translateY(-2px);
}
.asc-sd-other-sub {
  display: block;
  font-family: "Fragment Mono", monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  color: rgba(201, 208, 210, 0.55);
  margin-bottom: 4px;
}
.asc-sd-other-name {
  font-size: 17px;
  font-weight: 400;
}

/* Closing Banner */
.asc-sd-closing {
  border-radius: 18px;
  border: 1px solid rgba(201, 208, 210, 0.14);
  background: linear-gradient(135deg, rgba(201, 208, 210, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
  padding: 36px 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.asc-sd-closing h2 {
  margin: 0 0 8px;
  font-size: clamp(26px, 2.8vw, 40px);
  font-weight: 300;
  color: #f2f5f6;
}
.asc-sd-closing p {
  margin: 0;
  font-size: 15.5px;
  color: rgba(201, 208, 210, 0.74);
}

@media (max-width: 1199.98px) {
  .asc-sd-hero {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .asc-sd-bento,
  .asc-sd-process {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .asc-sd-others {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 809.98px) {
  .asc-sd-root {
    padding: 108px 24px 48px;
  }
  .asc-sd-inner {
    gap: 56px;
  }
  .asc-sd-bento,
  .asc-sd-process {
    grid-template-columns: 1fr;
  }
  .asc-sd-closing {
    padding: 24px 20px;
  }
}
`;

function LiveHeroIllustration({ slug }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 2400);
    return () => clearInterval(t);
  }, []);

  const cycle = () => setStep((s) => (s + 1) % 3);

  if (slug === "creative-posting") {
    return jsxs("div", {
      className: "asc-sd-stage-card",
      onClick: cycle,
      role: "button",
      tabIndex: 0,
      children: [
        jsxs("div", {
          className: "asc-sd-stage-top",
          children: [
            jsx("span", { children: "BRAND FEED COMPOSER" }),
            jsxs("span", {
              className: "asc-sd-live-pill",
              children: [jsx("span", { className: "asc-sd-live-dot" }), "12 POSTS QUEUED"],
            }),
          ],
        }),
        jsxs("div", {
          className: "asc-sd-stage-body",
          children: [
            jsxs("div", {
              className: "asc-sd-cr-grid",
              children: [
                jsxs("div", {
                  className: "asc-sd-cr-canvas",
                  children: [
                    jsx("span", { className: "asc-sd-cr-shape", "data-mode": String(step) }),
                    jsxs("div", {
                      className: "asc-sd-cr-bars",
                      children: [
                        jsx("span", { className: "asc-sd-cr-bar" }),
                        jsx("span", { className: "asc-sd-cr-bar asc-sd-cr-bar--s" }),
                      ],
                    }),
                  ],
                }),
                jsxs("div", {
                  style: { display: "flex", flexDirection: "column", gap: "12px" },
                  children: [
                    jsxs("div", {
                      className: "asc-sd-chip-row",
                      children: [
                        jsx("span", { className: "asc-sd-chip", "data-active": String(step === 0), children: "Post" }),
                        jsx("span", { className: "asc-sd-chip", "data-active": String(step === 1), children: "Carousel" }),
                        jsx("span", { className: "asc-sd-chip", "data-active": String(step === 2), children: "Story" }),
                      ],
                    }),
                    jsx("div", {
                      style: { fontSize: "13px", color: "rgba(201, 208, 210, 0.72)", lineHeight: 1.5 },
                      children: ["Single visual launch frame", "Multi-slide story narrative", "Vertical announcement format"][step],
                    }),
                  ],
                }),
              ],
            }),
            jsxs("div", {
              className: "asc-sd-stage-hint",
              children: [jsx("span", { children: "CLICK TO CYCLE FORMAT" }), jsx("span", { children: `0${step + 1} / 03` })],
            }),
          ],
        }),
      ],
    });
  }

  if (slug === "website-development") {
    const isMobile = step % 2 === 1;
    return jsxs("div", {
      className: "asc-sd-stage-card",
      onClick: cycle,
      role: "button",
      tabIndex: 0,
      children: [
        jsxs("div", {
          className: "asc-sd-stage-top",
          children: [
            jsx("span", { children: "WEB RUNTIME PREVIEW" }),
            jsxs("span", {
              className: "asc-sd-live-pill",
              children: [jsx("span", { className: "asc-sd-live-dot" }), isMobile ? "MOBILE 390PX" : "DESKTOP 1440PX"],
            }),
          ],
        }),
        jsxs("div", {
          className: "asc-sd-stage-body",
          children: [
            jsxs("div", {
              className: "asc-sd-web-chrome",
              children: [
                jsxs("span", { className: "asc-sd-web-dots", children: [jsx("span", {}), jsx("span", {}), jsx("span", {})] }),
                jsx("span", {
                  style: { fontFamily: '"Fragment Mono", monospace', fontSize: "10.5px", color: "rgba(201,208,210,0.58)" },
                  children: "asccentify.studio",
                }),
              ],
            }),
            jsxs("div", {
              className: "asc-sd-web-cols",
              "data-view": isMobile ? "mobile" : "desktop",
              children: [
                jsxs("div", {
                  className: "asc-sd-web-panel",
                  children: [jsx("span", { className: "asc-sd-cr-bar" }), jsx("span", { className: "asc-sd-cr-bar asc-sd-cr-bar--s" })],
                }),
                jsxs("div", {
                  className: "asc-sd-web-panel",
                  children: [jsx("span", { className: "asc-sd-cr-bar asc-sd-cr-bar--s" }), jsx("span", { className: "asc-sd-cr-bar" })],
                }),
              ],
            }),
            jsxs("div", {
              className: "asc-sd-web-meter",
              children: [
                jsx("strong", { children: isMobile ? "98" : "100" }),
                jsx("span", { style: { color: "rgba(201,208,210,0.6)" }, children: "Core Web Vitals" }),
                jsx("span", {
                  className: "asc-sd-web-track",
                  children: jsx("span", { className: "asc-sd-web-fill", style: { width: isMobile ? "95%" : "100%" } }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  if (slug === "app-development") {
    return jsxs("div", {
      className: "asc-sd-stage-card",
      onClick: cycle,
      role: "button",
      tabIndex: 0,
      children: [
        jsxs("div", {
          className: "asc-sd-stage-top",
          children: [
            jsx("span", { children: "PRODUCT BUILD PIPELINE" }),
            jsxs("span", {
              className: "asc-sd-live-pill",
              children: [jsx("span", { className: "asc-sd-live-dot" }), "LIVE SYNC"],
            }),
          ],
        }),
        jsxs("div", {
          className: "asc-sd-stage-body",
          children: [
            jsxs("div", {
              className: "asc-sd-app-nodes",
              children: ["Auth", "API", "Ship"].map((lbl, idx) =>
                jsxs(
                  "div",
                  {
                    className: "asc-sd-app-node",
                    "data-active": String(step === idx),
                    children: [
                      jsx("span", { className: "asc-sd-app-dot" }),
                      jsx("span", { style: { fontSize: "12px", color: "#edf1f2" }, children: lbl }),
                    ],
                  },
                  lbl
                )
              ),
            }),
            jsxs("div", {
              className: "asc-sd-app-status",
              children: [
                jsx("span", { children: `v2.4 · ${["Auth & session active", "Realtime sync verified", "iOS & Web staging live"][step]}` }),
                jsx("span", { children: "PASS" }),
              ],
            }),
          ],
        }),
      ],
    });
  }

  return jsxs("div", {
    className: "asc-sd-stage-card",
    onClick: cycle,
    role: "button",
    tabIndex: 0,
    children: [
      jsxs("div", {
        className: "asc-sd-stage-top",
        children: [
          jsx("span", { children: "DESIGN TOKEN INSPECTOR" }),
          jsxs("span", {
            className: "asc-sd-live-pill",
            children: [jsx("span", { className: "asc-sd-live-dot" }), "8PT SYSTEM"],
          }),
        ],
      }),
      jsxs("div", {
        className: "asc-sd-stage-body",
        children: [
          jsxs("div", {
            className: "asc-sd-pd-stage",
            children: [
              jsxs("div", {
                className: "asc-sd-pd-frame",
                "data-state": String(step),
                children: [
                  jsx("span", { className: "asc-sd-pd-h tl" }),
                  jsx("span", { className: "asc-sd-pd-h tr" }),
                  jsx("span", { className: "asc-sd-pd-h bl" }),
                  jsx("span", { className: "asc-sd-pd-h br" }),
                  jsx("span", { className: "asc-sd-pd-btn", children: "Primary Action" }),
                  jsx("span", {
                    style: { fontFamily: '"Fragment Mono", monospace', fontSize: "10.5px", color: "rgba(201,208,210,0.65)" },
                    children: `R:${[6, 8, 12][step]} · ${["Base", "Hover", "Outline"][step]}`,
                  }),
                ],
              }),
              jsxs("div", {
                className: "asc-sd-chip-row",
                children: [
                  jsx("span", { className: "asc-sd-chip", "data-active": String(step === 0), children: "Default" }),
                  jsx("span", { className: "asc-sd-chip", "data-active": String(step === 1), children: "Hover" }),
                  jsx("span", { className: "asc-sd-chip", "data-active": String(step === 2), children: "Outline" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function resolveSlug() {
  if (typeof window !== "undefined") {
    const clean = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (SERVICE_PAGES[clean]) return clean;
    const fromMain = document.getElementById("main")?.dataset?.ascService;
    if (fromMain && SERVICE_PAGES[fromMain]) return fromMain;
  }
  return "creative-posting";
}

function ensureDetailStyles() {
  if (typeof document === "undefined" || !document.head) return;
  let style = document.getElementById(DETAIL_STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = DETAIL_STYLE_ID;
    style.textContent = DETAIL_CSS;
    document.head.appendChild(style);
  }
}

export const ServiceDetailPage = forwardRef(function ServiceDetailPage(props, ref) {
  useCurrentRoute();
  useLocaleInfo();
  useRouter();
  useIsOnFramerCanvas();

  ensureDetailStyles();
  const slug = resolveSlug();
  const data = SERVICE_PAGES[slug] || SERVICE_PAGES["creative-posting"];
  const others = SERVICE_LIST.filter((item) => item.slug !== data.slug);

  useLayoutEffect(() => {
    ensureDetailStyles();
    // The page title comes from the server-rendered <title> (lib/site.ts pageTitles); don't override it.
  }, [data.title]);

  return jsx("div", {
    ref,
    className: "asc-sd-root framer-0XRIV",
    children: jsxs("main", {
      className: "asc-sd-inner",
      children: [
        jsxs("section", {
          className: "asc-sd-hero",
          children: [
            jsxs("div", {
              className: "asc-sd-copy",
              children: [
                jsx("p", { className: "asc-sd-kicker", children: data.kicker }),
                jsx("h1", { className: "asc-sd-h1", children: data.tagline }),
                jsx("p", { className: "asc-sd-lead", children: data.heroLead }),
                jsx("div", {
                  className: "asc-sd-tags",
                  children: data.tags.map((t) => jsx("span", { className: "asc-sd-tag", children: t }, t)),
                }),
                jsxs("div", {
                  className: "asc-sd-actions",
                  children: [
                    jsx("a", {
                      className: "asc-sd-cta",
                      href: `/contact?service=${data.ctaService}`,
                      children: "Talk to an expert →",
                    }),
                    jsx("span", { className: "asc-sd-turnaround", children: data.turnaround }),
                  ],
                }),
              ],
            }),
            jsx(LiveHeroIllustration, { slug: data.slug }),
          ],
        }),

        jsx("div", { className: "asc-sd-divider" }),

        jsxs("section", {
          children: [
            jsxs("div", {
              className: "asc-sd-sec-head",
              children: [
                jsx("p", { className: "asc-sd-kicker", children: "WHAT'S INCLUDED" }),
                jsx("h2", { className: "asc-sd-sec-title", children: `How we elevate your ${data.title.toLowerCase()}` }),
              ],
            }),
            jsx("div", {
              className: "asc-sd-bento",
              children: data.deliverables.map((item) =>
                jsxs(
                  "article",
                  {
                    className: "asc-sd-card",
                    children: [
                      jsx("span", { className: "asc-sd-card-num", children: item.num }),
                      jsx("h3", { children: item.title }),
                      jsx("p", { children: item.desc }),
                    ],
                  },
                  item.num
                )
              ),
            }),
          ],
        }),

        jsxs("section", {
          children: [
            jsxs("div", {
              className: "asc-sd-sec-head",
              children: [
                jsx("p", { className: "asc-sd-kicker", children: "EXECUTION SPRINT" }),
                jsx("h2", { className: "asc-sd-sec-title", children: "From kickoff to production" }),
              ],
            }),
            jsx("div", {
              className: "asc-sd-process",
              children: data.process.map((step) =>
                jsxs(
                  "div",
                  {
                    className: "asc-sd-step",
                    children: [
                      jsx("span", { className: "asc-sd-card-num", children: step.step }),
                      jsx("h4", { children: step.title }),
                      jsx("p", { children: step.desc }),
                    ],
                  },
                  step.step
                )
              ),
            }),
          ],
        }),

        jsxs("section", {
          children: [
            jsxs("div", {
              className: "asc-sd-sec-head",
              children: [
                jsx("p", { className: "asc-sd-kicker", children: "OTHER CAPABILITIES" }),
                jsx("h2", { className: "asc-sd-sec-title", children: "Explore the rest of our studio" }),
              ],
            }),
            jsx("div", {
              className: "asc-sd-others",
              children: others.map((o) =>
                jsxs(
                  "a",
                  {
                    className: "asc-sd-other-link",
                    href: o.path,
                    children: [
                      jsxs("div", {
                        children: [
                          jsx("span", { className: "asc-sd-other-sub", children: `${o.num} · SERVICE` }),
                          jsx("span", { className: "asc-sd-other-name", children: o.title }),
                        ],
                      }),
                      jsx("span", { "aria-hidden": "true", children: "→" }),
                    ],
                  },
                  o.slug
                )
              ),
            }),
          ],
        }),

        jsxs("section", {
          className: "asc-sd-closing",
          children: [
            jsxs("div", {
              children: [
                jsx("h2", { children: `Ready to start ${data.title}?` }),
                jsx("p", { children: "Tell us what you are building and get a focused execution plan on the call." }),
              ],
            }),
            jsx("a", {
              className: "asc-sd-cta",
              href: `/contact?service=${data.ctaService}`,
              children: "Book discovery call →",
            }),
          ],
        }),
      ],
    }),
  });
});

export default ServiceDetailPage;
