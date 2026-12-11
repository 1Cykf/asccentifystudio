import { StepIllustration, type IllustrationName } from "./StepIllustrations";
import { eyebrow as eyebrowClass, pageWidth } from "../ui";

// Side by side, the cards share one set of rows (illustration, title, description, tags) through
// subgrid, so a title that wraps pushes the same row down in every card and everything stays level.
// grid-cols-1 is needed: Safari grows an implicit column to fit the illustration's aspect ratio.
const card =
  "flex flex-col rounded-2xl border p-7 max-desktop:p-6 max-tablet:rounded-[14px] max-tablet:p-5 " +
  "laptop:row-span-4 laptop:grid laptop:grid-cols-1 laptop:grid-rows-subgrid";
const tagPill =
  "rounded-lg border px-3.5 py-2 text-[13.5px] leading-[1.2] max-[1366px]:px-2.75 max-[1366px]:py-1.75 max-[1366px]:text-[13px] " +
  "max-tablet:px-3 max-tablet:text-[12.5px] laptop:max-[1100px]:px-2.25 laptop:max-[1100px]:py-1.5 laptop:max-[1100px]:text-[12px]";

// --sk is the illustration's line tone and --plate its solid plate colour (that tone at 9% over the card).
const dark = {
  card: "border-mist/14 bg-card [--plate:#191b1c] [--sk:var(--color-mist)]",
  title: "text-title",
  copy: "text-mist/72",
  tag: "border-mist/14",
};
const light = {
  card: "border-mist bg-mist [--plate:#b7bdbf] [--sk:var(--color-ink)]",
  title: "text-ink",
  copy: "text-ink/68",
  tag: "border-ink/16",
};

type Step = { title: string; description: string; tags: readonly string[]; illustration: IllustrationName };

type ServiceStepsProps = {
  id?: string;
  eyebrow: string;
  heading: string;
  lede: string;
  steps: readonly Step[];
};

/** Three dual-tone step cards with a heading row, used on the service pages. The middle card is highlighted. */
export function ServiceSteps({ id, eyebrow, heading, lede, steps }: ServiceStepsProps) {
  return (
    <section id={id} className={`${pageWidth} pt-6 max-tablet:pt-10`} aria-labelledby="steps-heading" data-section={eyebrow}>
      <div className="flex items-end justify-between gap-12 max-laptop:flex-col max-laptop:items-start max-laptop:gap-5">
        <div className="flex flex-col gap-6 max-tablet:gap-4.5">
          <p className={eyebrowClass} data-reveal>
            {eyebrow}
          </p>
          <h2 id="steps-heading" className="font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em]" data-reveal>
            {heading}
          </h2>
        </div>
        <p className="max-w-105 text-[16px] leading-[1.6] font-light text-mist/78 max-tablet:text-[15px]" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          {lede}
        </p>
      </div>

      <ol className="mt-12 grid grid-cols-3 gap-x-5 gap-y-0 max-laptop:max-w-155 max-laptop:grid-cols-1 max-laptop:gap-y-5 max-tablet:mt-8 max-tablet:gap-y-4">
        {steps.map((step, i) => {
          const tone = i === 1 ? light : dark;
          return (
            <li
              key={step.title}
              className={`${card} ${tone.card}`}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
            >
              <div className="@container relative mb-8 aspect-16/10 w-full self-start perspective-[900px] max-desktop:mb-7 max-tablet:mb-6" aria-hidden="true">
                <StepIllustration name={step.illustration} textTone={tone.title} />
              </div>
              <h3 className={`font-headline text-[26px] leading-[1.2] font-light tracking-[-0.01em] max-desktop:text-[22px] max-tablet:text-[21px] ${tone.title}`}>{step.title}</h3>
              <p className={`mt-3 text-[15.5px] leading-[1.6] font-light max-desktop:text-[14.5px] ${tone.copy}`}>{step.description}</p>
              <ul className="mt-8 flex flex-wrap content-start gap-2 max-desktop:mt-7 max-tablet:mt-6 laptop:max-[1100px]:gap-1.5">
                {step.tags.map((tag) => (
                  <li key={tag} className={`${tagPill} ${tone.title} ${tone.tag}`}>
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
