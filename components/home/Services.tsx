"use client";

import { useState } from "react";
import { services } from "../../lib/content";
import { eyebrow, pageWidth } from "../ui";

// `data-active` on each service (group/svc) reveals its details and lights up its title on desktop.
const titleButton =
  "flex w-full cursor-pointer items-center gap-6 py-6 text-left font-headline text-[48.96px] leading-[1.1] font-extralight text-muted transition-[color] duration-350 ease-out " +
  "group-first/svc:pt-0 hover:text-mist group-data-active/svc:text-paper group-data-active/svc:hover:text-paper max-desktop:gap-4.5 max-desktop:text-[38px] max-tablet:cursor-default max-tablet:gap-0 max-tablet:p-0 max-tablet:text-mist";
/** Diamond marker: outline, with a small filled diamond on the active service. */
const diamond =
  "absolute top-1/2 left-1/2 -translate-1/2 rotate-45 transition-[border-color,width,height] duration-350 ease-out";
const body =
  "invisible col-2 row-[1/span_4] max-w-[542px] translate-y-2 opacity-0 [transition:opacity_0.4s_var(--ease-out),translate_0.4s_var(--ease-out),visibility_0s_0.4s] " +
  "group-data-active/svc:visible group-data-active/svc:translate-none group-data-active/svc:opacity-100 group-data-active/svc:[transition:opacity_0.5s_var(--ease-out)_0.05s,translate_0.5s_var(--ease-out)_0.05s] " +
  "max-tablet:visible max-tablet:flex max-tablet:max-w-none max-tablet:translate-none max-tablet:flex-col max-tablet:opacity-100 max-tablet:[transition:none]";
/** Wraps on desktop; on mobile it is a marquee. */
const tagRow =
  "flex-wrap gap-x-2.5 gap-y-3.5 py-0.5 max-tablet:flex-none max-tablet:animate-tags-marquee max-tablet:flex-nowrap max-tablet:gap-2.5 max-tablet:py-0 max-tablet:pr-2.5";
const tagPill =
  "inline-flex h-7.5 items-center gap-2.5 rounded-full border-[1.5px] border-mist/32 bg-ink pt-1 pr-5 pb-1 pl-4 text-[14.04px] leading-[1.6] whitespace-nowrap max-tablet:h-10.5 max-tablet:py-2 max-tablet:pr-6 max-tablet:pl-5 max-tablet:text-[16.02px]";

// Mobile only: the first two services are large, the rest compact.
const regular = {
  item: "max-tablet:py-8",
  title: "max-tablet:text-[52.2px]",
  body: "max-tablet:mt-5.75",
  tags: "max-tablet:mb-6",
};
const compact = {
  item: "max-tablet:py-12",
  title: "max-tablet:text-[30.42px] max-tablet:leading-[1.15]",
  body: "max-tablet:mt-8",
  tags: "max-tablet:mb-3.75",
};

/**
 * "What we do". Desktop: service names on the left, the hovered/selected one's details on the right.
 * Mobile: every service stacked, with its tags scrolling sideways. Same markup for both.
 */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section className={`${pageWidth} mt-43 max-desktop:mt-30 max-tablet:mt-32`} aria-labelledby="services-heading" data-section="Services">
      <h2 id="services-heading" className={eyebrow} data-reveal>
        What we do
      </h2>
      <div className="mt-16 grid grid-cols-[minmax(0,542px)_minmax(0,1fr)] gap-x-[142px] max-desktop:grid-cols-2 max-desktop:gap-x-12 max-tablet:mt-8 max-tablet:block" role="tablist" aria-orientation="vertical">
        {services.map((s, i) => {
          const size = i < 2 ? regular : compact;
          return (
            <div key={s.href} className={`group/svc contents max-tablet:block max-tablet:border-t max-tablet:border-mist/32 max-tablet:last:border-b ${size.item}`} data-active={i === active || undefined}>
              <h3 className="col-1 border-b border-mist/32 group-last/svc:border-b-0 max-tablet:border-b-0" data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}>
                <button
                  type="button"
                  className={`${titleButton} ${size.title}`}
                  role="tab"
                  id={`svc-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls={`svc-panel-${i}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="relative size-6 flex-none max-tablet:hidden" aria-hidden="true">
                    <span className={`${diamond} size-4 rounded-[1.5px] border border-mist/32 group-data-active/svc:border-mist`} />
                    <span className={`${diamond} size-px rounded-[0.75px] bg-mist group-data-active/svc:size-1.5`} />
                  </span>
                  {s.title}
                </button>
              </h3>
              <div className={`${body} ${size.body}`} role="tabpanel" id={`svc-panel-${i}`} aria-labelledby={`svc-tab-${i}`}>
                <p className="text-[18px] leading-[1.82] tracking-[0.018em] max-desktop:text-[16px] max-tablet:text-[16.02px] max-tablet:leading-[1.6] max-tablet:tracking-normal">{s.description}</p>
                <div className={`mt-13 overflow-hidden max-tablet:-order-1 max-tablet:-mx-6 max-tablet:mt-0 max-tablet:flex max-tablet:w-[calc(100%+48px)] ${size.tags}`}>
                  <ul className={`flex ${tagRow}`}>
                    {s.tags.map((tag) => (
                      <li key={tag} className={tagPill}>
                        <span aria-hidden="true">
                          ◦
                        </span>
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {/* Second copy so the mobile marquee loops seamlessly. */}
                  <ul className={`hidden max-tablet:flex ${tagRow}`} aria-hidden="true">
                    {s.tags.map((tag) => (
                      <li key={tag} className={tagPill}>
                        <span aria-hidden="true">
                          ◦
                        </span>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <a className="group/link mt-11 inline-flex items-center gap-3.5 focus-visible:outline-none max-tablet:mt-6 max-tablet:self-start" href={s.href}>
                  <span className="relative py-1 font-mono text-[13px] tracking-[0.16em] uppercase after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-[scale] after:duration-450 after:ease-out group-hocus/link:after:scale-x-100 motion-reduce:after:transition-none max-tablet:text-[12px]">Explore {s.title}</span>
                  <span className="inline-flex size-9 items-center justify-center overflow-hidden rounded-full border-[1.5px] border-mist/32 transition-[background-color,color,border-color] duration-300 ease-[ease] group-hocus/link:border-mist group-hocus/link:bg-mist group-hocus/link:text-ink motion-reduce:transition-none max-tablet:size-8.5" aria-hidden="true">
                    <svg className="transition-[rotate] duration-450 ease-out group-hover/link:rotate-45 motion-reduce:transition-none" viewBox="0 0 16 16" width="14" height="14">
                      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
