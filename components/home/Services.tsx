"use client";

import { useState } from "react";
import { services } from "../../lib/content";

/**
 * "What we do". Desktop: service names on the left, the hovered/selected one's details on the right.
 * Mobile: every service stacked, with its tags scrolling sideways. Same markup for both (styles/home.css).
 */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className="services page-width" aria-labelledby="services-heading" data-section="Services">
      <h2 id="services-heading" className="eyebrow" data-reveal>
        What we do
      </h2>
      <div className="services__list" role="tablist" aria-orientation="vertical">
        {services.map((s, i) => (
          <div key={s.href} className="svc" data-active={i === active || undefined}>
            <h3 className="svc__title" data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}>
              <button
                type="button"
                role="tab"
                id={`svc-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`svc-panel-${i}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="svc__marker" aria-hidden="true">
                  <span className="svc__diamond" />
                  <span className="svc__diamond-fill" />
                </span>
                {s.title}
              </button>
            </h3>
            <div className="svc__body" role="tabpanel" id={`svc-panel-${i}`} aria-labelledby={`svc-tab-${i}`}>
              <p className="svc__desc">{s.description}</p>
              <div className="svc__tags">
                <ul className="svc__tag-row">
                  {s.tags.map((tag) => (
                    <li key={tag} className="svc__tag">
                      <span className="svc__bullet" aria-hidden="true">
                        ◦
                      </span>
                      {tag}
                    </li>
                  ))}
                </ul>
                {/* Second copy so the mobile marquee loops seamlessly. */}
                <ul className="svc__tag-row svc__tag-row--loop" aria-hidden="true">
                  {s.tags.map((tag) => (
                    <li key={tag} className="svc__tag">
                      <span className="svc__bullet" aria-hidden="true">
                        ◦
                      </span>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
