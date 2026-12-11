"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Section = { el: HTMLElement; label: string };

/**
 * Fixed column of dots on the right, one per `[data-section]` element on the page. The dot for the
 * section you're reading is highlighted; hovering shows its name and clicking scrolls to it.
 */
export function SectionDots() {
  const [sections, setSections] = useState<Section[]>([]);
  const [active, setActive] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const found = [...document.querySelectorAll<HTMLElement>("[data-section]")].map((el) => ({
      el,
      label: el.dataset.section ?? "",
    }));
    setSections(found);
    if (!found.length) return;

    const update = () => {
      // The active section is the last one whose top has passed the upper quarter of the viewport.
      const line = window.innerHeight * 0.25;
      let current = 0;
      found.forEach((s, i) => {
        if (s.el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    // A handful of rect reads per scroll event; React skips the render when the index is unchanged.
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (sections.length < 2) return null;

  return (
    <nav aria-label="Page sections">
      {/* White marks inverted against whatever is underneath, so they read on the dark page and the white CTA. */}
      <ol className="fixed top-1/2 right-2 z-40 flex -translate-y-1/2 flex-col items-end gap-1 mix-blend-difference max-tablet:hidden">
        {sections.map((s, i) => (
          <li key={s.label + i}>
            <button
              type="button"
              className="group/dot relative flex cursor-pointer items-center px-2.5 py-1.25 text-paper focus-visible:outline-none"
              aria-current={i === active || undefined}
              aria-label={`Go to ${s.label}`}
              onClick={() => {
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                s.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
              }}
            >
              {/* Out of the layout, so the hidden names don't sit over the page's own buttons. */}
              <span className="pointer-events-none absolute top-1/2 right-full -translate-y-1/2 translate-x-1.5 font-mono text-[10px] tracking-[0.16em] whitespace-nowrap uppercase opacity-0 [transition:opacity_0.2s_ease,translate_0.2s_var(--ease-out)] group-hocus/dot:translate-x-0 group-hocus/dot:opacity-90 motion-reduce:transition-none">{s.label}</span>
              <span className="size-1.5 rounded-full bg-paper opacity-35 [transition:height_0.3s_var(--ease-out),opacity_0.3s_ease] group-hover/dot:opacity-70 group-focus-visible/dot:shadow-[0_0_0_2px_#fff] group-aria-[current=true]/dot:h-4.5 group-aria-[current=true]/dot:opacity-100 motion-reduce:transition-none" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
