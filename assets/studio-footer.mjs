import { C as initReactRuntime, d as h } from "./react.B4lOa1lM.mjs";

initReactRuntime();

const GMAIL_BASE =
  "https://mail.google.com/mail/?view=cm&fs=1&to=enquiry@asccentify-studio.com";

const FOOTER_CSS = `
.asc-footer {
  width: 100%;
  max-width: 2560px;
  box-sizing: border-box;
  padding: 72px 80px 40px;
  font-family: "Inter", "Stack Sans Text", sans-serif;
  position: relative;
}
.asc-footer-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 56px;
}
.asc-footer-top {
  display: grid;
  grid-template-columns: minmax(260px, 1.35fr) minmax(320px, 1.65fr);
  gap: 64px;
  align-items: start;
}
.asc-footer-brand {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 420px;
}
.asc-footer-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  width: fit-content;
}
.asc-footer-logo img {
  width: 36px;
  height: 26px;
  object-fit: contain;
  display: block;
}
.asc-footer-wordmark {
  font-family: "Asccentify Wordmark", "Stack Sans Text", sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 1;
  letter-spacing: -0.025em;
  white-space: nowrap;
}
.asc-footer-tagline {
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  font-weight: 400;
}
.asc-footer-sub-wrap {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.asc-footer-sub-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
}
.asc-footer-sub-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
}
.asc-footer-form {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  flex-wrap: wrap;
}
.asc-footer-input {
  flex: 1 1 210px;
  min-width: 0;
  height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  font-size: 13.5px;
  font-family: inherit;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.asc-footer-btn {
  flex: none;
  height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  border: none;
  font-size: 13.5px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.asc-footer-btn:hover {
  opacity: 0.88;
}
.asc-footer-cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(120px, 1fr));
  gap: 36px;
  justify-self: end;
  width: 100%;
  max-width: 640px;
}
.asc-footer-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.asc-footer-col-title {
  margin: 0 0 2px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
.asc-footer-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.asc-footer-link {
  text-decoration: none;
  font-size: 13.5px;
  line-height: 1.35;
  transition: opacity 0.2s ease;
  width: fit-content;
}
.asc-footer-link:hover {
  opacity: 0.7;
}
.asc-footer-locations {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.asc-footer-loc {
  display: flex;
  align-items: center;
  gap: 10px;
}
.asc-footer-loc-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.asc-footer-loc-city {
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.25;
}
.asc-footer-loc-country {
  font-size: 12px;
  line-height: 1.25;
}
.asc-footer-social-block {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.asc-footer-social-row {
  display: flex;
  align-items: center;
  gap: 10px;
}
.asc-footer-icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.asc-footer-icon-btn:hover {
  opacity: 0.78;
}
.asc-footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  padding-top: 24px;
  flex-wrap: wrap;
  font-size: 12.5px;
  line-height: 1.4;
}
.asc-footer-bottom-links {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.asc-footer-legal-name {
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
@media (max-width: 1199.98px) {
  .asc-footer {
    padding: 56px 40px 36px;
  }
  .asc-footer-top {
    grid-template-columns: 1fr;
    gap: 44px;
  }
  .asc-footer-cols {
    justify-self: start;
    max-width: none;
  }
}
@media (max-width: 809.98px) {
  .asc-footer {
    padding: 40px 24px 32px;
  }
  .asc-footer-inner {
    gap: 40px;
  }
  .asc-footer-cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
  }
  .asc-footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
`;

function IndiaFlag() {
  return h(
    "svg",
    {
      width: 22,
      height: 22,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      style: { flex: "none", borderRadius: "50%", display: "block" },
    },
    h("clipPath", { id: "asc-in-clip" }, h("circle", { cx: 12, cy: 12, r: 12 })),
    h(
      "g",
      { clipPath: "url(#asc-in-clip)" },
      h("rect", { x: 0, y: 0, width: 24, height: 8, fill: "#FF9933" }),
      h("rect", { x: 0, y: 8, width: 24, height: 8, fill: "#FFFFFF" }),
      h("rect", { x: 0, y: 16, width: 24, height: 8, fill: "#138808" }),
      h("circle", { cx: 12, cy: 12, r: 2.3, fill: "none", stroke: "#000080", strokeWidth: 0.9 }),
      h("circle", { cx: 12, cy: 12, r: 0.6, fill: "#000080" })
    )
  );
}

function MailIcon({ color }) {
  return h(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    h("rect", { x: 2, y: 4, width: 20, height: 16, rx: 2 }),
    h("path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })
  );
}

function CalendarIcon({ color }) {
  return h(
    "svg",
    { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
    h("rect", { x: 3, y: 4, width: 18, height: 18, rx: 2 }),
    h("line", { x1: 16, y1: 2, x2: 16, y2: 6 }),
    h("line", { x1: 8, y1: 2, x2: 8, y2: 6 }),
    h("line", { x1: 3, y1: 10, x2: 21, y2: 10 })
  );
}

export function StudioFooter({ isLight = false, style = {} }) {
  const palette = isLight
    ? {
        heading: "#0b1210",
        body: "#4c5553",
        muted: "#687679",
        border: "rgba(0, 0, 0, 0.1)",
        iconBg: "#f2f3f2",
        iconBorder: "rgba(0, 0, 0, 0.1)",
      }
    : {
        heading: "var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #e5e9ea)",
        body: "rgba(201, 208, 210, 0.78)",
        muted: "rgba(201, 208, 210, 0.56)",
        border: "rgba(200, 207, 209, 0.16)",
        iconBg: "rgba(255, 255, 255, 0.06)",
        iconBorder: "rgba(200, 207, 209, 0.18)",
      };

  return h(
    "footer",
    {
      className: "asc-footer",
      "data-framer-name": isLight ? "Desktop / Light" : "Desktop / Dark",
      style: { color: palette.body, ...style },
    },
    h("style", { dangerouslySetInnerHTML: { __html: FOOTER_CSS } }),
    h(
      "div",
      { className: "asc-footer-inner" },
      h(
        "div",
        { className: "asc-footer-top" },
        h(
          "div",
          { className: "asc-footer-brand" },
          h(
            "a",
            { className: "asc-footer-logo", href: "/", "aria-label": "Asccentify Studio home" },
            h("img", { src: "/assets/asccentify-logo.png", alt: "", width: 36, height: 26 }),
            h("span", { className: "asc-footer-wordmark", style: { color: palette.heading } }, "Asccentify Studio")
          ),
          h(
            "p",
            { className: "asc-footer-tagline", style: { color: palette.body } },
            "Creative direction, visual identity, websites & digital products for ambitious brands."
          )
        ),
        h(
          "div",
          { className: "asc-footer-cols" },
          h(
            "div",
            { className: "asc-footer-col" },
            h("p", { className: "asc-footer-col-title", style: { color: palette.heading } }, "Company"),
            h(
              "div",
              { className: "asc-footer-links" },
              h("a", { className: "asc-footer-link", href: "/", style: { color: palette.body } }, "Home"),
              h("a", { className: "asc-footer-link", href: "/work", style: { color: palette.body } }, "Work"),
              h("a", { className: "asc-footer-link", href: "/about", style: { color: palette.body } }, "About"),
              h("a", { className: "asc-footer-link", href: "/contact", style: { color: palette.body } }, "Contact")
            )
          ),
          h(
            "div",
            { className: "asc-footer-col" },
            h("p", { className: "asc-footer-col-title", style: { color: palette.heading } }, "Services"),
            h(
              "div",
              { className: "asc-footer-links" },
              h("a", { className: "asc-footer-link", href: "/service", style: { color: palette.body } }, "Creative Posting"),
              h("a", { className: "asc-footer-link", href: "/service", style: { color: palette.body } }, "Website Development"),
              h("a", { className: "asc-footer-link", href: "/service", style: { color: palette.body } }, "App Development"),
              h("a", { className: "asc-footer-link", href: "/service", style: { color: palette.body } }, "Product Design")
            )
          ),
          h(
            "div",
            { className: "asc-footer-col" },
            h("p", { className: "asc-footer-col-title", style: { color: palette.heading } }, "Based in"),
            h(
              "div",
              { className: "asc-footer-locations" },
              h(
                "div",
                { className: "asc-footer-loc" },
                h(IndiaFlag),
                h(
                  "div",
                  { className: "asc-footer-loc-text" },
                  h("span", { className: "asc-footer-loc-city", style: { color: palette.heading } }, "Gurugram"),
                  h("span", { className: "asc-footer-loc-country", style: { color: palette.muted } }, "India")
                )
              )
            ),
            h(
              "div",
              { className: "asc-footer-social-block" },
              h("p", { className: "asc-footer-col-title", style: { color: palette.heading } }, "Connect"),
              h(
                "div",
                { className: "asc-footer-social-row" },
                h(
                  "a",
                  {
                    className: "asc-footer-icon-btn",
                    href: GMAIL_BASE,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "Email Asccentify Studio on Gmail",
                    title: "enquiry@asccentify-studio.com",
                    style: { backgroundColor: palette.iconBg, border: `1px solid ${palette.iconBorder}` },
                  },
                  h(MailIcon, { color: palette.heading })
                ),
                h(
                  "a",
                  {
                    className: "asc-footer-icon-btn",
                    href: "/contact",
                    "aria-label": "Book a meeting with Asccentify Studio",
                    title: "Book a meeting",
                    style: { backgroundColor: palette.iconBg, border: `1px solid ${palette.iconBorder}` },
                  },
                  h(CalendarIcon, { color: palette.heading })
                )
              )
            )
          )
        )
      ),
      h(
        "div",
        { className: "asc-footer-bottom", style: { borderTop: `1px solid ${palette.border}`, color: palette.muted } },
        h("span", null, "© 2026 All rights reserved."),
        h(
          "div",
          { className: "asc-footer-bottom-links" },
          h("a", { className: "asc-footer-link", href: "/pp", style: { color: palette.muted } }, "Privacy Policy"),
          h(
            "a",
            {
              className: "asc-footer-link",
              href: GMAIL_BASE,
              target: "_blank",
              rel: "noopener noreferrer",
              style: { color: palette.muted },
            },
            "enquiry@asccentify-studio.com"
          )
        ),
        h("span", { className: "asc-footer-legal-name", style: { color: palette.muted } }, "ASCCENTIFY STUDIO")
      )
    )
  );
}
