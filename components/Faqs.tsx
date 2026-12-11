"use client";

import { useState } from "react";

export type Faq = { q: string; a: string };

/** Hairline accordion: one answer open at a time. */
export function Faqs({ items }: { items: readonly Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex min-w-0 flex-col border-t border-mist/16">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="group/faq border-b border-mist/16 transition-[border-color] duration-240 ease-[ease] hover:border-b-mist/34 data-open:border-b-mist/34" data-open={isOpen || undefined}>
            <h3>
              <button
                id={`faq-q-${i}`}
                className="group/trigger flex w-full cursor-pointer items-center justify-between gap-5 px-1 py-6 text-left text-[#7d8588] transition-[color] duration-220 ease-[ease] hover:text-[#d7dddd] focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-mist/45 group-data-open/faq:text-paper group-data-open/faq:hover:text-paper max-tablet:gap-3.5 max-tablet:px-0.5 max-tablet:py-5"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="flex min-w-0 items-center gap-4 max-tablet:gap-3">
                  <svg className="size-3.5 flex-none text-[#5b6265] [transition:color_0.22s_ease,rotate_0.28s_var(--ease-out)] group-hover/trigger:text-[#a6afb2] group-data-open/faq:rotate-90 group-data-open/faq:text-title motion-reduce:transition-none" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 1.75 14.25 8 8 14.25 1.75 8Z" stroke="currentColor" strokeWidth="1.15" />
                    <circle cx="8" cy="8" r="1.2" fill="currentColor" />
                  </svg>
                  <span className="font-headline text-[clamp(19px,1.75vw,24px)] leading-[1.3] font-extralight tracking-[-0.015em] max-tablet:text-[18px]">{f.q}</span>
                </span>
                <span className="inline-flex size-6 flex-none items-center justify-center text-[#7d8588] [transition:color_0.22s_ease,rotate_0.26s_var(--ease-out)] group-hover/trigger:text-[#d7dddd] group-data-open/faq:rotate-45 group-data-open/faq:text-paper motion-reduce:transition-none" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${i}`}
              className="grid grid-rows-[0fr] opacity-0 [transition:grid-template-rows_0.3s_var(--ease-out),opacity_0.24s_ease] group-data-open/faq:grid-rows-[1fr] group-data-open/faq:opacity-100 motion-reduce:transition-none"
              role="region"
              aria-labelledby={`faq-q-${i}`}
              inert={!isOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[62ch] pr-9 pb-6.5 pl-8.5 text-[15.5px] leading-[1.65] font-light text-[#a6aeb0] max-tablet:pr-4.5 max-tablet:pb-5.5 max-tablet:pl-7 max-tablet:text-[14.5px]">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
