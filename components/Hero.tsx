import { Fragment } from "react";
import { RollText } from "./RollText";
import { button } from "./ui";

// Glass mouse outline: ::before is the soft glow on one corner, ::after the crisp edge on the other.
const cueMouse =
  "relative flex h-9.5 w-6 justify-center rounded-full bg-[linear-gradient(180deg,rgba(201,208,210,0.04)_0%,rgba(0,0,0,0.32)_100%)] backdrop-blur-[10px] " +
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border-[2.2px] before:border-mist/92 before:blur-[6.5px] before:[mask-image:linear-gradient(135deg,black_0%,black_38%,transparent_78%)] " +
  "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-[1.5px] after:border-mist/78 after:[mask-image:linear-gradient(135deg,transparent_15%,rgba(0,0,0,0.45)_45%,black_70%,black_100%)]";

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
    <section className="relative flex h-svh min-h-140 items-end px-9 pb-12 max-tablet:h-[740px] max-tablet:min-h-0 max-tablet:pr-5 max-tablet:pb-7.75 max-tablet:pl-6" aria-labelledby="hero-title" data-section="Intro">
      <div>
        <h1 id="hero-title" className="font-headline text-[63px] leading-[1.1] font-extralight whitespace-nowrap max-desktop:text-[54px] max-tablet:text-[length:min(9.6vw,54px)] max-tablet:leading-[1.08]" data-reveal>
          {lines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <div className="mt-8 flex items-center gap-7 max-tablet:mt-6.75 max-tablet:flex-col max-tablet:items-start max-tablet:gap-9.75" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <p className="max-w-[395px] text-[15.5px] leading-[1.48] max-tablet:text-[16.02px] max-tablet:leading-[1.6]">{lede}</p>
          <a className={button("hero")} href="/contact">
            <RollText>Talk to an expert</RollText>
          </a>
        </div>
      </div>
      <a className="fixed bottom-7 left-1/2 z-5 inline-flex -translate-x-1/2 opacity-82 [transition:opacity_0.45s_var(--ease-out),translate_0.45s_ease] hover:opacity-100 max-tablet:bottom-6 scrolled:pointer-events-none scrolled:translate-y-2 scrolled:opacity-0" href={`#${scrollTarget}`} aria-label="Scroll down">
        <span className={cueMouse}>
          <span className="absolute top-2 z-2 size-1 animate-cue-dot rounded-full bg-[#e6ebed] shadow-[0_0_6px_rgba(201,208,210,0.55)] motion-reduce:animate-none" />
        </span>
      </a>
    </section>
  );
}
