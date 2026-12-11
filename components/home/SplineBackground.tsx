"use client";

import { useEffect, useRef } from "react";

const VIEWER_SRC = "https://cdn.spline.design/@splinetool/viewer@2.0.237/build/spline-viewer.js";
const SCENE_URL = "https://prod.spline.design/QzFYO-pwcQCbiF9t/scene.splinecode";

/**
 * The 3D scene fixed behind the hero. It loads only after the page itself has loaded, so the
 * text, images and fonts come first, then fades in. It fades out as the About section scrolls up.
 */
export function SplineBackground({ fadeTargetId }: { fadeTargetId: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    let viewer: HTMLElement | null = null;
    const mount = () => {
      if (!document.querySelector(`script[src="${VIEWER_SRC}"]`)) {
        const script = document.createElement("script");
        script.type = "module";
        script.src = VIEWER_SRC;
        document.head.appendChild(script);
      }
      viewer = document.createElement("spline-viewer");
      // touch-pan-y: let the page scroll when a swipe starts on the scene.
      viewer.className =
        "block size-full opacity-0 transition-opacity duration-1200 ease-out group-data-ready/scene:opacity-100 max-tablet:touch-pan-y";
      viewer.setAttribute("url", SCENE_URL);
      viewer.setAttribute("loading-anim-type", "none");
      viewer.addEventListener("load-complete", () => el.setAttribute("data-ready", ""), { once: true });
      el.appendChild(viewer);
    };

    let idle = 0;
    const schedule = () => {
      idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(mount, { timeout: 1500 })
          : window.setTimeout(mount, 200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    // Fade out while the About section scrolls past (same curve as the old site).
    let frame = 0;
    const fade = () => {
      frame = 0;
      const target = document.getElementById(fadeTargetId);
      if (!target) return;
      const vh = window.innerHeight;
      const r = target.getBoundingClientRect();
      const start = vh * 0.95;
      const end = vh * 0.3 - r.height;
      const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      const opacity = (1 - progress) ** 2;
      el.style.opacity = opacity < 0.002 ? "0" : opacity.toFixed(4);
      el.style.visibility = opacity < 0.002 ? "hidden" : "visible";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(fade);
    };
    fade();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("load", schedule);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      clearTimeout(idle);
      cancelAnimationFrame(frame);
      (viewer as { unload?: () => void } | null)?.unload?.();
      viewer?.remove();
    };
  }, [fadeTargetId]);

  return <div ref={wrap} className="group/scene fixed inset-0 z-0 h-lvh" aria-hidden="true" />;
}
