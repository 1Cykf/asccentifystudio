import { Fragment } from "react";
import { RollText } from "./RollText";

type HeroProps = {
  /** Headline, one entry per line. */
  lines: readonly string[];
  lede: string;
  /** Id of the section the scroll cue jumps to. */
  scrollTarget: string;
};

/** Full-height hero shared by the home and service pages; only the copy differs. */
export function Hero({ lines, lede, scrollTarget }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title" data-section="Intro">
      <div className="hero__content">
        <h1 id="hero-title" className="hero__title" data-reveal>
          {lines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <div className="hero__row" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <p className="hero__lede">{lede}</p>
          <a className="btn" href="/contact">
            <RollText>Talk to an expert</RollText>
          </a>
        </div>
      </div>
      <a className="scroll-cue" href={`#${scrollTarget}`} aria-label="Scroll down">
        <span className="scroll-cue__mouse">
          <span className="scroll-cue__dot" />
        </span>
      </a>
    </section>
  );
}
