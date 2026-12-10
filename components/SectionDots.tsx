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
      <ol className="section-dots">
        {sections.map((s, i) => (
          <li key={s.label + i}>
            <button
              type="button"
              className="section-dots__btn"
              aria-current={i === active || undefined}
              aria-label={`Go to ${s.label}`}
              onClick={() => {
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                s.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
              }}
            >
              <span className="section-dots__label">{s.label}</span>
              <span className="section-dots__dot" />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
