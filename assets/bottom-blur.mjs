const BOTTOM_BLUR_ID = "asccentify-bottom-blur";
const TOP_BLUR_ID = "asccentify-top-blur";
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
  height: 64px;
  transition: opacity 320ms cubic-bezier(0.25, 0, 0, 1);
}
#${TOP_BLUR_ID} {
  top: 0;
  height: 96px;
  transition: opacity 200ms cubic-bezier(0.25, 0, 0, 1);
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
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0) 40%, rgba(0, 0, 0, 0.38) 100%);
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
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.24) 55%, rgba(0, 0, 0, 0) 100%);
}

@media (max-width: 809.98px) {
  #${BOTTOM_BLUR_ID} {
    display: none !important;
    opacity: 0 !important;
    visibility: hidden !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  #${TOP_BLUR_ID} {
    height: 60px;
  }
  #${HERO_CUE_ID} {
    bottom: 24px;
  }
}

/* Remove dark 320px Framer nav shadow smudge over the white CTA and switch fixed nav cleanly to dark ink */
.framer-tR7CP .framer-cq0icq {
  transition: opacity 200ms cubic-bezier(0.25, 0, 0, 1);
}
html.asc-hide-cta-shadow nav.framer-tR7CP .framer-cq0icq {
  opacity: 0 !important;
  box-shadow: none !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) {
  background: rgba(255, 255, 255, 0.9) !important;
  backdrop-filter: blur(12px) !important;
  -webkit-backdrop-filter: blur(12px) !important;
  border-bottom: 1px solid rgba(9, 11, 12, 0.08) !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-cq0icq {
  opacity: 0 !important;
  box-shadow: none !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-UPOM4 .framer-u17h4z::after {
  color: #090b0c !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-UPOM4 .framer-h8ofvn img {
  filter: brightness(0) !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-3d6qea-container p {
  color: #090b0c !important;
  --framer-text-color: #090b0c !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) #asc-services-chevron {
  color: #090b0c !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-1ufpp1n-container a,
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-1ufpp1n-container a[data-framer-name^="Button Light"] {
  background-color: #090b0c !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-1ufpp1n-container p {
  color: #ffffff !important;
  --framer-text-color: #ffffff !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-1gp9hf9-container svg {
  filter: brightness(0) !important;
}

/* ── Desktop, Tablet & Mobile spacing, typography fit, and overlap prevention ── */
.framer-1iid61v-container,
.framer-17c1dpc-container {
  z-index: 30 !important;
}

@media (min-width: 810px) {
  /* Contain 3D Hero scene cleanly inside Hero & tuck Hero copy+CTA into the bottom-left corner (Image 1 layout) */
  .framer-i9orE .framer-7o1u1h {
    overflow: clip !important;
    width: calc(100% + 96px) !important;
    max-width: none !important;
    margin-left: -48px !important;
    margin-right: -48px !important;
    padding-left: 36px !important;
    padding-right: 36px !important;
    padding-bottom: 48px !important;
  }
  .framer-i9orE .framer-7o1u1h .framer-15bue4i {
    gap: 32px !important;
  }
  .framer-i9orE .framer-gejurk {
    gap: 28px !important;
  }
  .framer-i9orE .framer-nkwvob {
    width: 395px !important;
    min-width: 395px !important;
    max-width: 395px !important;
    flex: none !important;
  }
  .framer-i9orE .framer-nkwvob p {
    font-size: 15.5px !important;
    --framer-font-size: 15.5px !important;
    line-height: 1.48 !important;
    white-space: normal !important;
  }
  .framer-i9orE .framer-115rr1i {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
  }
  /* Unify all section mono kicker titles (About Us, What We Do, Recent Work, subpages) at About Us size */
  .framer-i9orE .framer-1u9ixmh h2,
  .framer-i9orE .framer-2d6jj3 h2,
  .framer-i9orE .framer-1l60z81 h2,
  .framer-i9orE .framer-yxtt7q h2,
  .framer-0XRIV .framer-1i73eqc .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-1e4jmnw .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-mazlah .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-wnvsd6 .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-pi2p2q .framer-styles-preset-1iu62qj,
  .framer-iMRuZ .framer-1io2ukm .framer-styles-preset-1iu62qj {
    font-size: 15px !important;
    --framer-font-size: 15px !important;
    letter-spacing: 0.18em !important;
    line-height: 1.2 !important;
  }
  .framer-i9orE .framer-17uuuhg {
    padding-top: 24px !important;
    padding-bottom: 24px !important;
    gap: 120px !important;
  }
  .framer-i9orE .framer-ddz0mt {
    height: 148px !important;
    min-height: 0 !important;
  }
  .framer-i9orE .framer-y7w02v {
    height: 174px !important;
    min-height: 0 !important;
  }
  .framer-i9orE .framer-tbuj4d {
    height: 140px !important;
    min-height: 0 !important;
  }
}

@media (max-width: 1199.98px) and (min-width: 810px) {
  .framer-H4KuY .framer-1j9iudb {
    gap: 28px !important;
  }
  .framer-H4KuY .framer-7x0tp8 {
    max-width: 44% !important;
    gap: 44px !important;
  }
  .framer-H4KuY .framer-7x0tp8 h3 {
    font-size: clamp(19px, 2.55vw, 27px) !important;
    line-height: 1.18 !important;
    white-space: normal !important;
    word-break: normal !important;
  }
  .framer-H4KuY .framer-v9o8i.framer-7gxhyj {
    width: 50% !important;
    min-width: 0 !important;
    flex: 1 1 0 !important;
  }
  .framer-i9orE .framer-115rr1i {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
  }
  .framer-i9orE .framer-17uuuhg {
    gap: 96px !important;
  }
  .framer-i9orE .framer-ddz0mt {
    height: 116px !important;
  }
  .framer-i9orE .framer-y7w02v {
    height: 128px !important;
  }
  .framer-i9orE .framer-tbuj4d {
    height: 108px !important;
  }
  .framer-i9orE .framer-2srn8u-container,
  .framer-0XRIV .framer-gamvxc,
  .framer-iMRuZ .framer-gnnd5i {
    gap: 96px !important;
  }
}

@media (max-width: 809.98px) {
  /* Homepage mobile hero, spacing, and typography consistency */
  .framer-i9orE .framer-7o1u1h {
    height: auto !important;
    min-height: min(100svh, 740px) !important;
    padding: 108px 0 40px !important;
    overflow: clip !important;
  }
  .framer-i9orE .framer-15bue4i {
    gap: 24px !important;
  }
  .framer-i9orE .framer-7o1u1h h1,
  .framer-0XRIV .framer-24t0f5 h1,
  .framer-iMRuZ .framer-tqgdfg h1,
  .framer-in23k .framer-1xhkvuk h1,
  .framer-in23k .framer-1xhkvuk p.framer-styles-preset-x3mnon {
    font-size: clamp(36px, 9.6vw, 42px) !important;
    line-height: 1.08 !important;
  }
  .framer-i9orE .framer-1w8htw7 {
    padding-top: 0 !important;
    padding-bottom: 72px !important;
    gap: 32px !important;
  }
  .framer-i9orE.framer-v-hicsjt .framer-115rr1i,
  .framer-i9orE .framer-115rr1i {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
    margin: 0 !important;
  }
  .framer-i9orE .framer-115rr1i .trusted-teams {
    padding: 40px 20px 32px !important;
  }
  .framer-i9orE .framer-tbuj4d {
    height: 72px !important;
    min-height: 0 !important;
  }
  .framer-i9orE .framer-ddz0mt,
  .framer-i9orE .framer-y7w02v {
    height: 64px !important;
    min-height: 0 !important;
  }
  .framer-i9orE .framer-scyxmf {
    gap: 44px !important;
    padding-top: 20px !important;
  }
  .framer-i9orE .framer-17uuuhg {
    gap: 52px !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
  }
  .framer-i9orE .framer-se1uv2 {
    gap: 24px !important;
  }
  .framer-i9orE .framer-1xzt7k3 {
    width: auto !important;
    padding: 0 !important;
  }
  .framer-i9orE .framer-yxtt7q {
    width: auto !important;
    flex: none !important;
    white-space: nowrap !important;
  }
  .framer-i9orE .framer-yxtt7q h2,
  .framer-i9orE .framer-yxtt7q p,
  .framer-i9orE .framer-1u9ixmh h2,
  .framer-i9orE .framer-2d6jj3 h2,
  .framer-i9orE .framer-1l60z81 h2,
  .framer-0XRIV .framer-1i73eqc .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-1e4jmnw .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-mazlah .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-wnvsd6 .framer-styles-preset-1iu62qj,
  .framer-0XRIV .framer-pi2p2q .framer-styles-preset-1iu62qj,
  .framer-iMRuZ .framer-1io2ukm .framer-styles-preset-1iu62qj {
    font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace !important;
    font-size: 13px !important;
    --framer-font-size: 13px !important;
    line-height: 1.2 !important;
    letter-spacing: 0.16em !important;
    white-space: nowrap !important;
    text-transform: uppercase !important;
  }
  .framer-i9orE .framer-y6upx6 {
    gap: 52px !important;
  }
  .framer-i9orE .framer-7qm5a6,
  .framer-i9orE .framer-rnry9v,
  .framer-i9orE .framer-y7j47k {
    height: 28px !important;
    min-height: 0 !important;
  }
  /* What We Do + Approach section headings & spacing */
  .framer-i9orE .framer-pplifo h3,
  .framer-0XRIV .framer-11d6a3b h3,
  .framer-0XRIV .framer-1j54zx0 h3,
  .framer-0XRIV .framer-1xyn6p0 h3,
  .framer-0XRIV .framer-1n71yz5 h3 {
    font-size: clamp(28px, 7.8vw, 33px) !important;
    line-height: 1.15 !important;
  }
  .framer-i9orE .framer-yyc0jv {
    gap: 24px !important;
    padding: 16px 0 !important;
  }
  /* Keep native sticky card-stack animation on mobile while curving corners & keeping SEE PROJECT visible */
  .framer-12QTo.framer-v-1les39s.framer-udhipa {
    width: 100% !important;
    height: 100% !important;
    border-radius: 18px !important;
    overflow: hidden !important;
  }
  .framer-12QTo.framer-v-1les39s .framer-4p33rx {
    flex: 1 1 0 !important;
    min-height: 0 !important;
    width: 100% !important;
  }
  .framer-12QTo.framer-v-1les39s .framer-ke6r5r {
    padding: 20px 20px 24px !important;
    gap: 20px !important;
    flex: none !important;
    height: min-content !important;
  }
  .framer-12QTo.framer-v-1les39s .framer-10hu105 {
    gap: 24px !important;
  }
  .framer-i9orE .framer-2srn8u-container {
    padding-bottom: 48px !important;
  }
  section[data-framer-name="CTA"] {
    padding-top: 84px !important;
    padding-bottom: 84px !important;
  }
  section[data-framer-name="CTA"] h2,
  .framer-0XRIV .framer-1j3d84q h2,
  .framer-0XRIV .framer-1039660 h2 {
    font-size: clamp(32px, 8.8vw, 38px) !important;
    line-height: 1.12 !important;
  }
  /* Service, About, and Work mobile breathing + overflow & reveal fixes */
  .framer-0XRIV .framer-1r2zmwe {
    overflow: clip !important;
  }
  .framer-0XRIV .framer-24t0f5 {
    padding-top: 108px !important;
    padding-bottom: 56px !important;
    gap: 28px !important;
  }
  .framer-0XRIV .framer-hvccmb,
  .framer-0XRIV .framer-pqg6x7,
  .framer-0XRIV .framer-fewioi,
  .framer-0XRIV .framer-bum973 {
    height: 88px !important;
  }
  .framer-0XRIV .framer-mazlah,
  .framer-0XRIV .framer-1xxeidm,
  .framer-0XRIV .framer-1spavyv,
  .framer-0XRIV .framer-qpm2eu,
  .framer-0XRIV .framer-1i1a9sr,
  .framer-0XRIV .framer-fcwzfh,
  .framer-0XRIV .framer-1rljyt3,
  .framer-0XRIV .framer-1kp7d49 {
    opacity: 1 !important;
    transform: none !important;
    position: relative !important;
    top: auto !important;
  }
  .framer-iMRuZ .framer-tqgdfg {
    padding-top: 96px !important;
    gap: 32px !important;
  }
  /* Mobile Footer single-line links, full underline, and clean font hierarchy */
  .asc-footer-nav {
    grid-template-columns: minmax(0, 1.38fr) minmax(0, 0.82fr) !important;
    column-gap: 16px !important;
    row-gap: 28px !important;
    padding: 28px 0 32px !important;
  }
  .asc-footer-link {
    font-size: 14.5px !important;
    white-space: nowrap !important;
  }
  .asc-footer-label {
    font-size: 11px !important;
    letter-spacing: 0.18em !important;
  }
  .asc-footer-email-big {
    font-size: clamp(16.5px, 4.4vw, 19.5px) !important;
    word-break: normal !important;
  }
  .asc-footer-email-big::after {
    transform: scaleX(1) !important;
  }
  .asc-footer-brand {
    font-size: 19px !important;
  }
  /* Mobile hamburger drawer: turn "talk to an expert" into a crisp bottom-right CTA button */
  nav.framer-tR7CP .framer-136ix80,
  nav.framer-tR7CP .framer-1hidt7v {
    display: none !important;
  }
  nav.framer-tR7CP .framer-hwse7b {
    display: flex !important;
    flex-direction: column !important;
  }
  nav.framer-tR7CP .framer-ssk38l {
    margin-top: auto !important;
    margin-bottom: 16px !important;
    align-self: flex-end !important;
    width: auto !important;
  }
  nav.framer-tR7CP .asc-mobile-services {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: -10px 0 0;
    padding: 0;
    width: 100%;
  }
  nav.framer-tR7CP .asc-mobile-svc-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 6px 6px 6px 2px;
    border-radius: 8px;
    text-decoration: none;
    color: rgba(255, 255, 255, 0.78);
    font-family: "Instrument Sans", "Geist", -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.25;
    letter-spacing: -0.015em;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 0.18s ease, color 0.18s ease;
  }
  nav.framer-tR7CP[data-framer-name*="Light"] .asc-mobile-svc-link {
    color: rgba(17, 17, 17, 0.78);
  }
  nav.framer-tR7CP .asc-mobile-svc-link:active {
    background-color: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }
  nav.framer-tR7CP[data-framer-name*="Light"] .asc-mobile-svc-link:active {
    background-color: rgba(0, 0, 0, 0.06);
    color: #000000;
  }
  nav.framer-tR7CP .asc-mobile-svc-left {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  nav.framer-tR7CP .asc-mobile-svc-ico {
    width: 15px;
    height: 15px;
    flex: 0 0 15px;
    opacity: 0.65;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  nav.framer-tR7CP .asc-mobile-svc-arrow {
    font-size: 12px;
    opacity: 0.42;
    flex-shrink: 0;
  }
  nav.framer-tR7CP .framer-ssk38l p,
  nav.framer-tR7CP .framer-ssk38l a {
    font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif !important;
    font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on !important;
    font-size: 13.5px !important;
    font-weight: 400 !important;
    letter-spacing: 0.02em !important;
    line-height: 1.2 !important;
    text-transform: uppercase !important;
    text-decoration: none !important;
  }
  nav.framer-tR7CP .framer-ssk38l a {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 12px 18px !important;
    border-radius: 7px !important;
    background: #ffffff !important;
    color: #000000 !important;
    --framer-text-color: #000000 !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35) !important;
    white-space: nowrap !important;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1) !important;
  }
  nav.framer-tR7CP .framer-ssk38l a:hover {
    transform: translateY(-2px);
  }
  nav.framer-tR7CP .framer-ssk38l a:active {
    transform: scale(0.97) !important;
  }
  nav.framer-tR7CP.framer-v-f9bkap .framer-ssk38l a {
    background: #000000 !important;
    color: #ffffff !important;
    --framer-text-color: #ffffff !important;
  }
  nav.framer-tR7CP .framer-ssk38l a .asc-mobile-cta-roll {
    position: relative;
    display: block;
    overflow: hidden;
    height: 1.2em;
    line-height: 1.2em;
  }
  nav.framer-tR7CP .framer-ssk38l a .asc-mobile-cta-line {
    display: block;
    transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
  }
  nav.framer-tR7CP .framer-ssk38l a .asc-mobile-cta-clone {
    position: absolute;
    left: 0;
    top: 0;
    display: block;
    transform: translateY(115%);
    transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
  }
  nav.framer-tR7CP .framer-ssk38l a:hover .asc-mobile-cta-line,
  nav.framer-tR7CP .framer-ssk38l a:focus-visible .asc-mobile-cta-line,
  nav.framer-tR7CP .framer-ssk38l a:active .asc-mobile-cta-line,
  nav.framer-tR7CP .framer-ssk38l a.asc-cta-switched .asc-mobile-cta-line {
    transform: translateY(-115%);
  }
  nav.framer-tR7CP .framer-ssk38l a:hover .asc-mobile-cta-clone,
  nav.framer-tR7CP .framer-ssk38l a:focus-visible .asc-mobile-cta-clone,
  nav.framer-tR7CP .framer-ssk38l a:active .asc-mobile-cta-clone,
  nav.framer-tR7CP .framer-ssk38l a.asc-cta-switched .asc-mobile-cta-clone {
    transform: translateY(0);
  }
  /* Mobile menu open stagger: hairline dividers draw left-to-right, links slide in 60ms apart, CTA pops cleanly */
  @keyframes asc-menu-line-draw {
    0% {
      transform: scaleX(0);
      opacity: 0;
    }
    100% {
      transform: scaleX(1);
      opacity: 1;
    }
  }
  @keyframes asc-menu-item-in {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @keyframes asc-menu-cta-pop {
    0% {
      opacity: 0;
      transform: translateY(14px) scale(0.95);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  nav.framer-tR7CP.asc-menu-open .framer-qupo6v a {
    pointer-events: none !important;
    cursor: default !important;
  }
  nav.framer-tR7CP.asc-menu-open .framer-qupo6v p {
    animation: asc-menu-item-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both;
  }
  nav.framer-tR7CP.asc-menu-open .asc-mobile-svc-link:nth-child(1) {
    animation: asc-menu-item-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) 0.06s both;
  }
  nav.framer-tR7CP.asc-menu-open .asc-mobile-svc-link:nth-child(2) {
    animation: asc-menu-item-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) 0.09s both;
  }
  nav.framer-tR7CP.asc-menu-open .asc-mobile-svc-link:nth-child(3) {
    animation: asc-menu-item-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
  }
  nav.framer-tR7CP.asc-menu-open .asc-mobile-svc-link:nth-child(4) {
    animation: asc-menu-item-in 0.32s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
  }
  nav.framer-tR7CP.asc-menu-open .framer-1153c4i {
    transform-origin: left center !important;
    animation: asc-menu-line-draw 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.17s both;
  }
  nav.framer-tR7CP.asc-menu-open .framer-1crn9bq p {
    animation: asc-menu-item-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.19s both;
  }
  nav.framer-tR7CP.asc-menu-open .framer-1i9oi0v {
    transform-origin: left center !important;
    animation: asc-menu-line-draw 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
  }
  nav.framer-tR7CP.asc-menu-open .framer-osdhh0 p {
    animation: asc-menu-item-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;
  }
  nav.framer-tR7CP.asc-menu-open .framer-ssk38l a {
    animation: asc-menu-cta-pop 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.29s both;
  }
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
  width: 24px;
  height: 38px;
  border-radius: 999px;
  position: relative;
  display: flex;
  justify-content: center;
  background: linear-gradient(180deg, rgba(201, 208, 210, 0.04) 0%, rgba(0, 0, 0, 0.32) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
/* Blurred top-left corner fading diagonally to bottom-right */
#${HERO_CUE_ID} .asc-cue-mouse::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2.2px solid rgba(201, 208, 210, 0.92);
  filter: blur(6.5px);
  mask-image: linear-gradient(135deg, black 0%, black 38%, transparent 78%);
  -webkit-mask-image: linear-gradient(135deg, black 0%, black 38%, transparent 78%);
  pointer-events: none;
}
/* Crisp, intact bottom-right half of the pill outline */
#${HERO_CUE_ID} .asc-cue-mouse::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1.5px solid rgba(201, 208, 210, 0.78);
  mask-image: linear-gradient(135deg, transparent 15%, rgba(0, 0, 0, 0.45) 45%, black 70%, black 100%);
  -webkit-mask-image: linear-gradient(135deg, transparent 15%, rgba(0, 0, 0, 0.45) 45%, black 70%, black 100%);
  pointer-events: none;
}
#${HERO_CUE_ID} .asc-cue-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #e6ebed;
  box-shadow: 0 0 6px rgba(201, 208, 210, 0.55);
  position: absolute;
  top: 8px;
  z-index: 2;
  animation: asc-cue-scroll-dot 1.85s cubic-bezier(0.22, 1, 0.36, 1) infinite;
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
a[data-framer-name^="Button Light"]:not(section[data-framer-name="CTA"] a),
.framer-CxdoA[data-framer-name^="Button Light"]:not(section[data-framer-name="CTA"] .framer-CxdoA) {
  background-color: #c9d0d2 !important;
}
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
.framer-12QTo.framer-udhipa {
  border-radius: 16px !important;
  overflow: hidden !important;
}
a[href*="/work/"]:hover img {
  transform: scale(1.035);
}

/* Tag pills (all 6 L/M/S Dark & Light variants) - static, no zoom animation, arrow cursor */
.framer-12jn2.framer-164dn13 {
  cursor: default !important;
  user-select: none;
  -webkit-user-select: none;
}
.framer-12jn2.framer-164dn13 * {
  cursor: default !important;
}

/* Services tabs: clickable & hoverable, right panel always visible with smooth left-to-right fade on switch */
.framer-m38ia-container,
.framer-izqykg-container,
.framer-vlki88-container {
  cursor: pointer !important;
}
.framer-m38ia-container *,
.framer-izqykg-container *,
.framer-vlki88-container * {
  cursor: pointer !important;
}
@keyframes asc-service-fade-in {
  0% {
    opacity: 0;
    transform: translateX(-14px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
/* Neutralize conflicting Framer Motion opacity/transform inside service panels */
.framer-v9o8i .framer-h9988v,
.framer-v9o8i .framer-1blj26e,
.framer-v9o8i .framer-1as13su,
.framer-v9o8i .framer-appdev-motion,
.framer-v9o8i .framer-16y0yo2,
.framer-v9o8i .framer-4d2y9x,
.framer-v9o8i .framer-1vnahba,
.framer-v9o8i .framer-sfoixd > *,
.framer-v9o8i .framer-1m8tsvb > *,
.framer-v9o8i .framer-g3xrap > * {
  opacity: 1 !important;
  transform: none !important;
  transition: none !important;
}
/* Single uniform left-to-right fade-in on whichever of the 4 service panels is active */
.framer-v9o8i .framer-uftoi2,
.framer-v9o8i .framer-jqu9hv,
.framer-v9o8i .framer-1xgsdki,
.framer-v9o8i .framer-appdev {
  will-change: transform, opacity;
  backface-visibility: hidden;
  animation: none !important;
}
.framer-v9o8i:not(.framer-v-1wwhmfb):not(.framer-v-ap4d):not(.framer-v-1xwfqtu) .framer-uftoi2,
.framer-v9o8i.framer-v-1wwhmfb .framer-jqu9hv,
.framer-v9o8i.framer-v-1xwfqtu .framer-1xgsdki,
.framer-v9o8i.framer-v-ap4d .framer-appdev {
  animation: asc-service-fade-in 0.85s cubic-bezier(0.16, 1, 0.3, 1) both !important;
}
@media (max-width: 1240px) and (min-width: 810px) {
  .framer-H4KuY .framer-7x0tp8 {
    max-width: 47% !important;
  }
  .framer-H4KuY .framer-x0a279,
  .framer-H4KuY .framer-efjfmp {
    width: 5% !important;
  }
}
.framer-v9o8i .framer-h9988v,
.framer-v9o8i .framer-1blj26e,
.framer-v9o8i .framer-1as13su,
.framer-v9o8i .framer-appdev-motion {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  width: 100% !important;
  gap: 52px !important;
}
.framer-v9o8i .framer-sfoixd,
.framer-v9o8i .framer-1m8tsvb,
.framer-v9o8i .framer-g3xrap {
  gap: 14px 10px !important;
}

/* Airy, legible editorial body typography (spaced words & lines in a single cohesive flow) */
.framer-i9orE .framer-s03i3i {
  max-width: 960px !important;
}
.framer-i9orE .framer-s03i3i p {
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif !important;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on !important;
  font-weight: 300 !important;
  font-size: clamp(17.5px, 1.4vw, 21px) !important;
  line-height: 1.88 !important;
  letter-spacing: 0.022em !important;
  word-spacing: 0.06em !important;
  color: rgba(235, 240, 242, 0.9) !important;
}
.framer-v9o8i p.framer-styles-preset-11q6ylj,
.framer-i9orE .framer-pplifo p.framer-styles-preset-11q6ylj,
.framer-0XRIV p.framer-styles-preset-1h4t8fd,
.framer-0XRIV p.framer-styles-preset-1764v71 {
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif !important;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on !important;
  font-weight: 300 !important;
  line-height: 1.82 !important;
  letter-spacing: 0.018em !important;
  word-spacing: 0.045em !important;
}
@media (max-width: 809.98px) {
  .framer-i9orE .framer-s03i3i p {
    font-size: 17px !important;
    line-height: 1.82 !important;
    letter-spacing: 0.02em !important;
    word-spacing: 0.05em !important;
  }
}

/* Remove "LEARN MORE ->" links on About and What We Do sections */
.framer-i9orE .framer-hbo8-container,
.framer-i9orE .framer-19s8nbw-container,
.framer-i9orE .framer-8nik69-container,
.framer-i9orE a[aria-label^="Learn More"] {
  display: none !important;
}

/* Navbar AS mark: slightly larger for the square 166x163 emblem */
.framer-UPOM4 img[src*="asccentify-logo.png"] {
  transform: scale(1.22) !important;
  transform-origin: center !important;
}

/* Navbar "TALK TO AN EXPERT" CTA: 3 overlapping team avatars, square-rounded (8px), cohesive platinum #c9d0d2 */
nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"] {
  display: inline-flex !important;
  flex-direction: row !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 9px !important;
  padding: 0 18px 0 10px !important;
  height: 44px !important;
  width: auto !important;
  border-radius: 8px !important;
}
nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatars {
  display: inline-flex !important;
  align-items: center !important;
  flex: none !important;
  pointer-events: none;
}
nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatar {
  width: 24px;
  height: 24px;
  border-radius: 999px;
  overflow: hidden;
  border: 2px solid #c9d0d2;
  background: #1a1e20;
  box-sizing: border-box;
  flex: none;
}
nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatar + .asc-nav-cta-avatar {
  margin-left: -7px;
}
nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatar img {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  object-position: center 20% !important;
}
html.asc-over-white-cta nav.framer-tR7CP:not(.asc-menu-open) .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatar,
nav.framer-tR7CP[data-framer-name*="Light"] .framer-1ufpp1n-container a[aria-label="talk to an expert"] .asc-nav-cta-avatar {
  border-color: #090b0c;
}

/* ── White editorial CTA section ("Your business is better than it looks.") ── */
section[data-framer-name="CTA"] {
  background-color: #ffffff !important;
  color: #000000 !important;
  box-shadow: 0 0 0 100vmax #ffffff !important;
  clip-path: inset(0 -100vmax) !important;
  padding-top: 64px !important;
  padding-bottom: 64px !important;
}
section[data-framer-name="CTA"] h2,
section[data-framer-name="CTA"] p:not(.framer-styles-preset-3z6pgq),
section[data-framer-name="CTA"] [data-framer-component-type="RichTextContainer"] p:not(.framer-styles-preset-3z6pgq) {
  color: #000000 !important;
  --framer-text-color: #000000 !important;
}
section[data-framer-name="CTA"] [data-framer-name="Line"] {
  background-color: rgba(0, 0, 0, 0.14) !important;
}
section[data-framer-name="CTA"] a,
section[data-framer-name="CTA"] a:hover,
section[data-framer-name="CTA"] a:focus,
section[data-framer-name="CTA"] a:active,
section.framer-608mq3 a,
section.framer-608mq3 a:hover,
section.framer-608mq3 a:focus,
section.framer-608mq3 a:active {
  background: #000000 !important;
  background-color: #000000 !important;
  opacity: 1 !important;
  visibility: visible !important;
  transform: none !important;
  box-shadow: none !important;
}
section[data-framer-name="CTA"] a *,
section[data-framer-name="CTA"] a:hover *,
section.framer-608mq3 a *,
section.framer-608mq3 a:hover * {
  color: #ffffff !important;
  --framer-text-color: #ffffff !important;
  --extracted-r6o4lv: #ffffff !important;
}

/* Navbar logo subtle hover */
.framer-UPOM4 {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
}
.framer-UPOM4:hover {
  transform: scale(1.04);
  opacity: 0.9;
}

/* Contact page (/contact): scale down oversized display headings & match Discovery Call / What Happens */
.framer-in23k .framer-styles-preset-kmfmac,
.framer-in23k .asc-call-expect__head h2 {
  font-size: clamp(32px, 3.8vw, 54px) !important;
  --framer-font-size: clamp(32px, 3.8vw, 54px) !important;
  line-height: 1.08 !important;
  --framer-line-height: 1.08 !important;
}
.framer-in23k .asc-call-expect__head h2 {
  max-width: 24ch !important;
}
.framer-in23k .framer-styles-preset-1h4t8fd {
  font-size: clamp(16px, 1.35vw, 20px) !important;
  --framer-font-size: clamp(16px, 1.35vw, 20px) !important;
  line-height: 1.45 !important;
}
.framer-in23k .framer-styles-preset-1iu62qj,
.framer-in23k .asc-call-expect__head p {
  font-size: 13px !important;
  --framer-font-size: 13px !important;
  letter-spacing: 0.18em !important;
  line-height: 1.2 !important;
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

    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = BLUR_CSS;

    let bottomEl = null;
    if (window.innerWidth >= 810) {
      bottomEl = document.getElementById(BOTTOM_BLUR_ID) || createLayers(BOTTOM_BLUR_ID);
      if (!bottomEl.isConnected) document.body.appendChild(bottomEl);
    } else {
      document.getElementById(BOTTOM_BLUR_ID)?.remove();
    }

    const topEl = document.getElementById(TOP_BLUR_ID) || createLayers(TOP_BLUR_ID);
    if (!topEl.isConnected) document.body.appendChild(topEl);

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

    const ensureNavCtaAvatars = () => {
      document.querySelectorAll('nav.framer-tR7CP .framer-1ufpp1n-container a[aria-label="talk to an expert"]').forEach((ctaLink) => {
        if (ctaLink.querySelector(".asc-nav-cta-avatars")) return;
        const wrap = document.createElement("span");
        wrap.className = "asc-nav-cta-avatars";
        wrap.setAttribute("aria-hidden", "true");
        for (const src of ["/assets/avatar-1.png", "/assets/avatar-2.png", "/assets/avatar-3.png"]) {
          const item = document.createElement("span");
          item.className = "asc-nav-cta-avatar";
          const img = document.createElement("img");
          img.src = src;
          img.alt = "";
          img.loading = "eager";
          img.decoding = "async";
          item.appendChild(img);
          wrap.appendChild(item);
        }
        const textBox = ctaLink.querySelector(".framer-wzq0cy");
        if (textBox) {
          ctaLink.insertBefore(wrap, textBox);
        } else {
          ctaLink.prepend(wrap);
        }
      });
      document.querySelectorAll(".framer-i9orE .framer-nkwvob p br").forEach((br) => {
        br.replaceWith(document.createTextNode(" "));
      });
    };

    const MOBILE_SERVICES = [
      {
        title: "Creative Posting",
        href: "/creative-posting",
        svg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
      },
      {
        title: "Website Development",
        href: "/website-development",
        svg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/><path d="M9 14l-2 2 2 2"/><path d="M15 14l2 2-2 2"/></svg>`,
      },
      {
        title: "App Development",
        href: "/app-development",
        svg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/></svg>`,
      },
      {
        title: "Product Design",
        href: "/product-design",
        svg: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      },
    ];

    const ensureMobileServicesList = (navEl) => {
      if (!navEl || window.innerWidth >= 810) return;
      const hw = navEl.querySelector(".framer-hwse7b");
      const servicesRow = hw?.querySelector(".framer-qupo6v");
      if (!hw || !servicesRow) return;

      const servicesAnchor = servicesRow.querySelector("a");
      if (servicesAnchor && !servicesAnchor.dataset.ascNoNav) {
        servicesAnchor.dataset.ascNoNav = "1";
        servicesAnchor.removeAttribute("href");
        servicesAnchor.addEventListener(
          "click",
          (e) => {
            e.preventDefault();
            e.stopPropagation();
          },
          { capture: true },
        );
      }

      if (hw.querySelector(".asc-mobile-services")) return;

      const list = document.createElement("div");
      list.className = "asc-mobile-services";
      for (const svc of MOBILE_SERVICES) {
        const a = document.createElement("a");
        a.className = "asc-mobile-svc-link";
        a.href = svc.href;
        a.innerHTML = `<span class="asc-mobile-svc-left"><span class="asc-mobile-svc-ico" aria-hidden="true">${svc.svg}</span><span>${svc.title}</span></span><span class="asc-mobile-svc-arrow" aria-hidden="true">&#8599;</span>`;
        a.addEventListener("click", () => {
          const closeBtn = navEl.querySelector('button[class*="framer-edtgd"]');
          closeBtn?.click();
        });
        list.appendChild(a);
      }
      servicesRow.insertAdjacentElement("afterend", list);
    };

    const updateVisibility = () => {
      ensureNavCtaAvatars();
      const doc = document.documentElement;
      const nav = [...document.querySelectorAll(".framer-tR7CP")].find((n) => n.getBoundingClientRect().width > 0) || document.querySelector(".framer-tR7CP");
      const navName = nav?.getAttribute("data-framer-name") || "";
      const isLightNav = navName.includes("Light");
      const isMobileMenuOpen = navName.includes("Open");

      if (nav) {
        nav.classList.toggle("asc-menu-open", isMobileMenuOpen);
        if (isMobileMenuOpen) ensureMobileServicesList(nav);
        const mobCta = nav.querySelector(".framer-ssk38l a");
        if (mobCta && !mobCta.querySelector(".asc-mobile-cta-roll")) {
          const label = mobCta.textContent?.trim() || "TALK TO AN EXPERT";
          mobCta.textContent = "";
          const roll = document.createElement("span");
          roll.className = "asc-mobile-cta-roll";
          const line1 = document.createElement("span");
          line1.className = "asc-mobile-cta-line";
          line1.textContent = label;
          const line2 = document.createElement("span");
          line2.className = "asc-mobile-cta-clone";
          line2.setAttribute("aria-hidden", "true");
          line2.textContent = label;
          roll.append(line1, line2);
          mobCta.appendChild(roll);
        }
        if (mobCta && isMobileMenuOpen && !mobCta.dataset.ascSwitched) {
          mobCta.dataset.ascSwitched = "1";
          setTimeout(() => {
            mobCta.classList.add("asc-cta-switched");
            setTimeout(() => mobCta.classList.remove("asc-cta-switched"), 550);
          }, 260);
        } else if (mobCta && !isMobileMenuOpen) {
          delete mobCta.dataset.ascSwitched;
          mobCta.classList.remove("asc-cta-switched");
        }
      }

      if (cueEl) {
        cueEl.classList.toggle("asc-cue-hidden", window.scrollY > 40 || isMobileMenuOpen);
      }

      if (window.innerWidth < 810) {
        bottomEl?.remove();
        bottomEl = null;
      } else {
        if (!bottomEl || !bottomEl.isConnected) {
          bottomEl = document.getElementById(BOTTOM_BLUR_ID) || createLayers(BOTTOM_BLUR_ID);
          document.body.appendChild(bottomEl);
        }
        const remaining = doc.scrollHeight - (window.scrollY + window.innerHeight);
        // Hide bottom blur near the bottom so the footer links remain razor-sharp.
        bottomEl.classList.toggle("asc-blur-hidden", remaining <= 120);
      }

      const cta = document.querySelector('section[data-framer-name="CTA"]');
      const ctaRect = cta?.getBoundingClientRect();
      const isNearWhiteCta = Boolean(ctaRect && ctaRect.top < 260 && ctaRect.bottom > 8);
      const isOverWhiteCta = Boolean(ctaRect && ctaRect.top < 54 && ctaRect.bottom > 28);
      doc.classList.toggle("asc-hide-cta-shadow", isNearWhiteCta && !isLightNav && !isMobileMenuOpen);
      doc.classList.toggle("asc-over-white-cta", isOverWhiteCta && !isLightNav && !isMobileMenuOpen);
      topEl.classList.toggle("asc-blur-hidden", window.scrollY <= 10 || isLightNav || isMobileMenuOpen || isOverWhiteCta);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    new MutationObserver(updateVisibility).observe(document.body, {
      attributes: true,
      childList: true,
      attributeFilter: ["data-framer-name"],
      subtree: true,
    });

    // Service panel fade-in is now driven deterministically by CSS on .framer-v9o8i active variants.
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
}

import "./services-dropdown.mjs";
import "./contact-cards-live.mjs";
import "./testimonials-carousel.mjs";
import "./contact-faqs.mjs";

initEdgeBlurs();
