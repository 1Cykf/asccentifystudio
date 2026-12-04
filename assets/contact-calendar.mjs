// Use the supplied Cal loader with the existing Framer React runtime's ref lifecycle.
// The module and namespace initialize once; each newly mounted container embeds once.
const mounted = new WeakSet();
let initialized = false;

function mountCalendar(element) {
  if (!element || mounted.has(element)) return;
  mounted.add(element);
  requestAnimationFrame(() => {
    if (!element.isConnected) { mounted.delete(element); return; }
    if (element.querySelector("iframe")) return;
    (function (C, A, L) {
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    const Cal = window.Cal;
    if (!initialized) {
      Cal("init", "30min", { origin: "https://app.cal.com" });
      Cal.config = Cal.config || {};
      Cal.config.forwardQueryParams = true;
      initialized = true;
    }
    Cal.ns["30min"]("inline", {
      elementOrSelector: element,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
      calLink: "asccentify-studio/30min",
    });
    setTimeout(() => {
      if (element.isConnected && !element.querySelector("iframe") && window.Cal?.ns?.["30min"]) {
        window.Cal.ns["30min"]("inline", {
          elementOrSelector: element,
          config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
          calLink: "asccentify-studio/30min",
        });
      }
    }, 1200);
    Cal.ns["30min"]("ui", {
      theme: "dark",
      hideEventTypeDetails: false,
      layout: "month_view",
      styles: { body: { background: "#000000" } },
      // Official Cal appearance variables; no access to iframe styles or DOM.
      cssVarsPerTheme: {
        dark: {
          "cal-bg": "#000000",
          "cal-bg-subtle": "#0a0a0a",
          "cal-bg-muted": "#050505",
          "cal-bg-emphasis": "#17191a",
          "cal-text": "#c9d0d2",
          "cal-text-emphasis": "#e5e9ea",
          "cal-text-subtle": "#a5adaf",
          "cal-text-muted": "#777f82",
          "cal-brand": "#c9d0d2",
          "cal-brand-emphasis": "#e0e5e6",
          "cal-brand-text": "#000000",
          "cal-brand-accent": "#000000",
          "cal-brand-subtle": "#252a2c",
          "cal-border": "#282c2e",
          "cal-border-subtle": "#202426",
          "cal-border-muted": "#17191a",
          "cal-border-emphasis": "#777f82",
          "cal-border-booker": "#282c2e",
          "cal-border-booker-width": "1px",
          radius: "8px",
          spacing: "3.5px",
        },
      },
    });
  });
}

export function renderContactCalendar(jsx) {
  return jsx("div", {
    id: "my-cal-inline-30min",
    ref: mountCalendar,
    // Let Cal's dimension messages size the iframe cleanly.
    style: { width: "100%", minWidth: 0, height: "auto", maxHeight: "none", overflow: "visible" },
  });
}
