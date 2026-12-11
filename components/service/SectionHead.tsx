import { eyebrow as eyebrowClass } from "../ui";

type SectionHeadProps = {
  /** Id for the heading, so the section can point to it with aria-labelledby. */
  id: string;
  eyebrow: string;
  heading: string;
  lede: string;
};

/** Heading row of a service page section: label and heading on the left, short intro on the right. */
export function SectionHead({ id, eyebrow, heading, lede }: SectionHeadProps) {
  return (
    <div className="flex items-end justify-between gap-12 max-laptop:flex-col max-laptop:items-start max-laptop:gap-5">
      <div className="flex flex-col gap-6 max-tablet:gap-4.5">
        <p className={eyebrowClass} data-reveal>
          {eyebrow}
        </p>
        <h2
          id={id}
          className="font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em]"
          data-reveal
        >
          {heading}
        </h2>
      </div>
      <p
        className="max-w-105 text-[16px] leading-[1.6] font-light text-mist/78 max-tablet:text-[15px]"
        data-reveal
        style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
      >
        {lede}
      </p>
    </div>
  );
}
