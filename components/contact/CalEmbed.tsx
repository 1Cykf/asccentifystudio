"use client";

import { useEffect, useRef } from "react";
import { calBooking } from "../../lib/contact";

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, (...args: unknown[]) => void>;
  q: unknown[];
  config?: Record<string, unknown>;
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const EMBED_SRC = "https://app.cal.com/embed/embed.js";

/** Cal's standard loader: queues calls until embed.js arrives. */
function loadCal(): CalApi {
  if (window.Cal) return window.Cal;
  const push = (api: { q: unknown[] }, args: unknown) => api.q.push(args);
  const cal = function (...args: unknown[]) {
    const self = window.Cal!;
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      document.head.appendChild(document.createElement("script")).src = EMBED_SRC;
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = Object.assign((...a: unknown[]) => push(api, a), { q: [] as unknown[] });
      const namespace = args[1];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self, ["initNamespace", namespace]);
      } else push(self, args);
      return;
    }
    push(self, args);
  } as CalApi;
  cal.q = [];
  cal.ns = {};
  window.Cal = cal;
  return cal;
}

const ui = {
  theme: "dark",
  hideEventTypeDetails: false,
  layout: "month_view",
  styles: { body: { background: "#000000" } },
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
};

/** Inline Cal.com month-view booker for the 30-minute discovery call. */
export function CalEmbed() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Guard against the second effect run in dev Strict Mode: Cal inserts its iframe asynchronously.
    if (!el || el.dataset.calMounted) return;
    el.dataset.calMounted = "true";
    const Cal = loadCal();
    const { namespace, calLink } = calBooking;
    if (!Cal.ns[namespace]) {
      Cal("init", namespace, { origin: "https://app.cal.com" });
      Cal.config = { ...Cal.config, forwardQueryParams: true };
    }
    const api = Cal.ns[namespace];
    api("inline", {
      elementOrSelector: el,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
      calLink,
    });
    api("ui", ui);
  }, []);

  return <div ref={ref} id="cal-booking" className="relative z-0 min-h-[559px] w-full min-w-0" />;
}
