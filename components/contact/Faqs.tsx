"use client";

import { useState } from "react";
import { faqs } from "../../lib/contact";

/** Hairline accordion: one answer open at a time. */
export function Faqs() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq__list">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq-item" data-open={isOpen || undefined}>
            <h3 className="faq-item__heading">
              <button
                id={`faq-q-${i}`}
                className="faq-item__trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="faq-item__q">
                  <svg className="faq-item__diamond" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 1.75 14.25 8 8 14.25 1.75 8Z" stroke="currentColor" strokeWidth="1.15" />
                    <circle cx="8" cy="8" r="1.2" fill="currentColor" />
                  </svg>
                  <span className="faq-item__question">{f.q}</span>
                </span>
                <span className="faq-item__icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              className="faq-item__panel"
              role="region"
              aria-labelledby={`faq-q-${i}`}
              inert={!isOpen}
            >
              <div className="faq-item__panel-inner">
                <p className="faq-item__answer">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
