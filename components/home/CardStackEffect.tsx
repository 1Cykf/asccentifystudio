"use client";

import { useEffect } from "react";

/**
 * Recent Work cards are sticky and pile up as you scroll (CSS). This shrinks each card
 * slightly as the next one slides over it.
 */
export function CardStackEffect({ selector }: { selector: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...document.querySelectorAll<HTMLElement>(selector)];
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
        const nextTop = next.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (vh - nextTop) / (vh - stickyTop)));
        const inner = card.firstElementChild as HTMLElement | null;
        if (inner) inner.style.transform = `translateY(${(24 * progress).toFixed(2)}px) scale(${(1 - 0.15 * progress).toFixed(4)})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [selector]);

  return null;
}
