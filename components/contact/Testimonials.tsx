"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { testimonials, type TestimonialLogo } from "../../lib/contact";

const N = testimonials.length;
/** Three copies of the cards so the track can step either way and loop seamlessly. */
const TRACK = [...testimonials, ...testimonials, ...testimonials];

function LogoBadge({ kind }: { kind: TestimonialLogo }) {
  if (kind === "thumbpin")
    return (
      <span className="testi-logo testi-logo--thumbpin">
        <span className="testi-logo__thumbpin-dot" />
      </span>
    );
  if (kind === "scale")
    return (
      <span className="testi-logo testi-logo--scale">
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
      <span className="testi-logo testi-logo--outsmartt">
        <svg width="21" height="21" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="3.8" cy="10" r="1.9" fill="currentColor" />
          <circle cx="11.8" cy="10" r="4.9" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </span>
    );
  return (
    <span className="testi-logo testi-logo--backend">
      <span className="testi-logo__backend">
        <span className="testi-logo__backend-box">B</span>
        <span className="testi-logo__backend-e">e.</span>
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

/** Two-up (one-up on mobile) testimonial carousel with arrows, dots, swipe and a gentle autoplay. */
export function Testimonials() {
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
    <section className="testi" aria-labelledby="testi-heading" data-section="Testimonials">
      <div className="testi__head">
        <div className="testi__titles">
          <p className="eyebrow contact-eyebrow">Testimonial</p>
          <h2 id="testi-heading" className="contact-heading">
            What companies <span>think about us</span>
          </h2>
        </div>
        <div className="testi__controls">
          <button className="testi__btn" type="button" aria-label="Previous testimonial" onClick={() => step(-1)}>
            <Arrow dir={-1} />
          </button>
          <button className="testi__btn" type="button" aria-label="Next testimonial" onClick={() => step(1)}>
            <Arrow dir={1} />
          </button>
        </div>
      </div>

      <div
        className="testi__viewport"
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
          className="testi__track"
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && e.propertyName === "transform") normalize();
          }}
        >
          {TRACK.map((t, i) => {
            const copy = Math.floor(i / N);
            return (
              <article key={i} className="testi-card" aria-hidden={copy !== 1 || undefined}>
                {t.quote ? <p className="testi-card__quote">“{t.quote}”</p> : <div className="testi-card__quote testi-card__quote--empty" />}
                <div className="testi-card__meta">
                  <span className="testi-card__stack" aria-hidden="true">
                    <span className="testi-card__avatar">
                      <img src={t.avatar} alt="" width={44} height={44} loading="lazy" decoding="async" />
                    </span>
                    <LogoBadge kind={t.logo} />
                  </span>
                  <span className="testi-card__names">
                    <span className="testi-card__name">{t.name}</span>
                    <span className="testi-card__role">{t.role}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="testi__dots" role="tablist" aria-label="Testimonial slides">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            className="testi__dot"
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
