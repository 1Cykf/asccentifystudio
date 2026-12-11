"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { testimonials, type TestimonialLogo } from "../lib/contact";
import { contactHeading, eyebrow, eyebrowSmall, pageWidth } from "./ui";

const N = testimonials.length;
/** Three copies of the cards so the track can step either way and loop seamlessly. */
const TRACK = [...testimonials, ...testimonials, ...testimonials];

// "contact" sits in that page's narrow column; "service" is full width with the larger service page headings.
const layouts = {
  contact: {
    section: "pt-10 pb-4 max-tablet:pb-2",
    eyebrow: eyebrowSmall,
    heading: `${contactHeading} tracking-[-0.02em]`,
    card: "flex-[0_0_calc((100%-18px)/2)] max-tablet:flex-[0_0_88%]",
  },
  service: {
    section: `${pageWidth} mt-35 max-desktop:mt-30 max-tablet:mt-24`,
    eyebrow,
    heading: "font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em]",
    card: "flex-[0_0_calc((100%-18px)/2)] wide:flex-[0_0_calc((100%-36px)/3)] max-tablet:flex-[0_0_88%]",
  },
};

const badge =
  "relative z-2 -ml-3.25 inline-flex size-11 flex-none items-center justify-center overflow-hidden rounded-full border-[2.5px] border-card select-none max-tablet:-ml-2.75 max-tablet:size-9.5 max-tablet:border-2";
const arrowButton =
  "inline-flex size-10.5 cursor-pointer items-center justify-center rounded-[10px] border border-mist/22 bg-mist/5 text-mist " +
  "[transition:background-color_0.22s_ease,border-color_0.22s_ease,color_0.22s_ease,scale_0.2s_var(--ease-out)] " +
  "hocus:border-mist hocus:bg-mist hocus:text-ink-soft focus-visible:outline-none active:scale-94 max-tablet:size-9.5";

function LogoBadge({ kind }: { kind: TestimonialLogo }) {
  if (kind === "thumbpin")
    return (
      <span className={`${badge} bg-paper shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]`}>
        <span className="block size-3.5 rounded-[2px] bg-[#e51924]" />
      </span>
    );
  if (kind === "scale")
    return (
      <span className={`${badge} bg-ink text-paper shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]`}>
        <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <rect x="5" y="2" width="9" height="3" />
          <rect x="11" y="5" width="3" height="6" />
          <rect x="8" y="5" width="3" height="3" />
          <rect x="5" y="8" width="3" height="3" />
          <rect x="2" y="11" width="3" height="3" />
        </svg>
      </span>
    );
  if (kind === "outsmartt")
    return (
      <span className={`${badge} bg-[#11221b] text-paper shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]`}>
        <svg width="21" height="21" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="3.8" cy="10" r="1.9" fill="currentColor" />
          <circle cx="11.8" cy="10" r="4.9" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </span>
    );
  return (
    <span className={`${badge} bg-paper shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]`}>
      <span className="inline-flex items-center gap-[1.5px] leading-none">
        <span className="inline-flex h-4.5 w-3.75 items-center justify-center rounded-[3px] bg-[#353739] text-[11.5px] font-extrabold text-paper">B</span>
        <span className="text-[12px] font-extrabold tracking-[-0.03em] text-[#353739]">e.</span>
      </span>
    </span>
  );
}

const Arrow = ({ dir }: { dir: -1 | 1 }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d={dir < 0 ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Two-up (one-up on mobile, three-up on very wide service pages) testimonial carousel with arrows, dots, swipe and a gentle autoplay. */
export function Testimonials({ layout = "contact" }: { layout?: keyof typeof layouts }) {
  const styles = layouts[layout];
  const trackRef = useRef<HTMLDivElement>(null);
  const index = useRef(N); // position in TRACK; starts in the middle copy
  const [activeDot, setActiveDot] = useState(0);
  const paused = useRef(false);
  const touchX = useRef<number | null>(null);

  /** Moves the track to `index`, with or without the slide transition. */
  const render = useCallback((animate: boolean) => {
    const track = trackRef.current;
    const cards = track?.children;
    if (!track || !cards?.[index.current]) return;
    const offset = (cards[index.current] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
    track.toggleAttribute("data-animate", animate);
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    setActiveDot(((index.current % N) + N) % N);
  }, []);

  /** Once the track has slid into the first or last copy, jump back to the same card in the middle copy. */
  const normalize = useCallback(() => {
    if (index.current >= 2 * N) index.current -= N;
    else if (index.current < N) index.current += N;
    else return;
    render(false);
  }, [render]);

  const goTo = useCallback(
    (next: number) => {
      normalize();
      void trackRef.current?.offsetWidth; // commit the un-animated jump before sliding
      index.current = next;
      render(true);
    },
    [normalize, render],
  );
  const step = useCallback(
    (delta: number) => {
      normalize();
      void trackRef.current?.offsetWidth;
      index.current += delta;
      render(true);
    },
    [normalize, render],
  );

  useLayoutEffect(() => render(false), [render]);

  useEffect(() => {
    const onResize = () => render(false);
    window.addEventListener("resize", onResize, { passive: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("resize", onResize);
    }
    const id = window.setInterval(() => {
      if (!paused.current) step(1);
    }, 2800);
    return () => {
      window.removeEventListener("resize", onResize);
      clearInterval(id);
    };
  }, [render, step]);

  return (
    <section className={`flex flex-col gap-9 max-tablet:gap-6 ${styles.section}`} aria-labelledby="testi-heading" data-section="Testimonials">
      <div className="flex items-end justify-between gap-6 max-tablet:items-center">
        <div className="flex min-w-0 flex-col gap-3.5">
          <p className={styles.eyebrow}>Testimonial</p>
          <h2 id="testi-heading" className={styles.heading}>
            What companies <span>think about us</span>
          </h2>
        </div>
        <div className="inline-flex flex-none gap-2.5">
          <button className={arrowButton} type="button" aria-label="Previous testimonial" onClick={() => step(-1)}>
            <Arrow dir={-1} />
          </button>
          <button className={arrowButton} type="button" aria-label="Next testimonial" onClick={() => step(1)}>
            <Arrow dir={1} />
          </button>
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
          paused.current = true;
        }}
        onTouchEnd={(e) => {
          const end = e.changedTouches[0]?.clientX;
          if (touchX.current !== null && end !== undefined && Math.abs(end - touchX.current) > 36) {
            step(end < touchX.current ? 1 : -1);
          }
          touchX.current = null;
          paused.current = false;
        }}
      >
        <div
          ref={trackRef}
          className="flex gap-4.5 will-change-transform data-animate:transition-transform data-animate:duration-340 data-animate:ease-out motion-reduce:data-animate:transition-none"
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && e.propertyName === "transform") normalize();
          }}
        >
          {TRACK.map((t, i) => {
            const copy = Math.floor(i / N);
            return (
              <article key={i} className={`flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[14px] border border-mist/14 bg-card p-7 transition-[border-color] duration-240 ease-[ease] hover:border-mist/28 max-tablet:p-5 ${styles.card}`} aria-hidden={copy !== 1 || undefined}>
                {t.quote ? <p className="text-[16.5px] leading-[1.62] font-light">“{t.quote}”</p> : <div className="min-h-19.5" />}
                <div className="flex items-center gap-3.5 border-t border-mist/10 pt-4.5 max-tablet:gap-2.5">
                  <span className="inline-flex flex-none items-center" aria-hidden="true">
                    <span className="relative z-1 size-11 flex-none overflow-hidden rounded-full border border-mist/22 bg-[#101214] max-tablet:size-9.5">
                      <img className="size-full object-cover object-[center_20%]" src={t.avatar} alt="" width={44} height={44} loading="lazy" decoding="async" />
                    </span>
                    <LogoBadge kind={t.logo} />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="truncate text-[16px] leading-[1.25] font-medium text-title">{t.name}</span>
                    <span className="truncate text-[13px] leading-[1.3] font-light text-muted">{t.role}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Testimonial slides">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            className="size-1.5 cursor-pointer rounded-full bg-mist/24 [transition:width_0.3s_var(--ease-out),background-color_0.25s_ease] aria-selected:w-6 aria-selected:bg-mist"
            type="button"
            role="tab"
            aria-selected={i === activeDot}
            aria-label={`Show testimonial ${i + 1} (${t.name})`}
            onClick={() => goTo(N + i)}
          />
        ))}
      </div>
    </section>
  );
}
