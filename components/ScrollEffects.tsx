"use client";

import { useEffect } from "react";

/**
 * Page-wide scroll behaviour, applied as attributes on <html> so the CSS can react:
 * - data-scrolled:      the page has left the very top (shows the top edge blur, hides the scroll cue)
 * - data-over-light:    the nav sits over a light section (nav switches to dark ink)
 * - data-near-bottom:   the footer is in view (hides the bottom edge blur)
 * Elements with [data-reveal] fade in once they scroll into view.
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      root.toggleAttribute("data-scrolled", y > 10);

      let overLight = false;
      for (const el of document.querySelectorAll<HTMLElement>("[data-nav-theme='light']")) {
        const r = el.getBoundingClientRect();
        if (r.top < 54 && r.bottom > 28) overLight = true;
      }
      root.toggleAttribute("data-over-light", overLight);

      const remaining = root.scrollHeight - (y + window.innerHeight);
      root.toggleAttribute("data-near-bottom", remaining <= 120);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="edge-blur edge-blur--top" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className={`edge-blur__layer edge-blur__layer--${n}`} />
        ))}
        <div className="edge-blur__layer edge-blur__fade" />
      </div>
      <div className="edge-blur edge-blur--bottom" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} className={`edge-blur__layer edge-blur__layer--${n}`} />
        ))}
        <div className="edge-blur__layer edge-blur__fade" />
      </div>
    </>
  );
}
