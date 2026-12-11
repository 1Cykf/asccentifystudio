"use client";

import { useEffect } from "react";

// Five stacked blurs, each stronger and closer to the screen edge, so content melts away gradually.
// --edge is the direction towards that edge.
const blurLayers = [
  "backdrop-blur-[1px] [mask-image:linear-gradient(var(--edge),transparent_0%,black_22%,black_48%,transparent_72%)]",
  "backdrop-blur-[2.5px] [mask-image:linear-gradient(var(--edge),transparent_18%,black_42%,black_68%,transparent_92%)]",
  "backdrop-blur-[5px] [mask-image:linear-gradient(var(--edge),transparent_36%,black_60%,black_86%,transparent_100%)]",
  "backdrop-blur-[9px] [mask-image:linear-gradient(var(--edge),transparent_54%,black_78%,black_100%)]",
  "backdrop-blur-[16px] [mask-image:linear-gradient(var(--edge),transparent_68%,black_90%,black_100%)]",
];

/**
 * Page-wide scroll behaviour, applied as attributes on <html> so the CSS can react:
 * - data-scrolled:      the page has left the very top (shows the top edge blur, hides the scroll cue)
 * - data-over-light:    the nav sits over a light section (nav switches to dark ink)
 * - data-near-bottom:   the footer is in view (hides the bottom edge blur)
 * Elements with [data-reveal] fade in once they scroll into view.
 * Pass `light` on white pages: the bottom edge then only blurs, without the dark tint.
 */
export function ScrollEffects({ light = false }: { light?: boolean }) {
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
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 h-24 opacity-0 transition-opacity duration-200 ease-fade [--edge:to_top] max-tablet:h-15 [html[data-scrolled]:not([data-over-light],[data-menu-open])_&]:opacity-100" aria-hidden="true">
        {blurLayers.map((layer) => (
          <div key={layer} className={`absolute inset-0 ${layer}`} />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.24)_55%,rgba(0,0,0,0)_100%)]" />
      </div>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-16 transition-opacity duration-320 ease-fade [--edge:to_bottom] max-tablet:hidden near-bottom:opacity-0" aria-hidden="true">
        {blurLayers.map((layer) => (
          <div key={layer} className={`absolute inset-0 ${layer}`} />
        ))}
        {!light && <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_40%,rgba(0,0,0,0.38)_100%)]" />}
      </div>
    </>
  );
}
