import { StepIllustration, type IllustrationName } from "./StepIllustrations";

type Step = { title: string; description: string; tags: readonly string[]; illustration: IllustrationName };

type ServiceStepsProps = {
  id?: string;
  eyebrow: string;
  heading: string;
  lede: string;
  steps: readonly Step[];
};

/** Three glass step cards with a heading row, used on the service pages. The middle card is highlighted. */
export function ServiceSteps({ id, eyebrow, heading, lede, steps }: ServiceStepsProps) {
  return (
    <section id={id} className="steps page-width" aria-labelledby="steps-heading" data-section={eyebrow}>
      <div className="steps__head">
        <div className="steps__titles">
          <p className="eyebrow" data-reveal>
            {eyebrow}
          </p>
          <h2 id="steps-heading" className="steps__heading" data-reveal>
            {heading}
          </h2>
        </div>
        <p className="steps__lede" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          {lede}
        </p>
      </div>

      <ol className="steps__grid">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="step-card"
            data-featured={i === 1 || undefined}
            data-reveal
            style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
          >
            <div className="step-card__illus" aria-hidden="true">
              <StepIllustration name={step.illustration} />
            </div>
            <h3 className="step-card__title">{step.title}</h3>
            <p className="step-card__desc">{step.description}</p>
            <ul className="step-card__tags">
              {step.tags.map((tag) => (
                <li key={tag} className="step-card__tag">
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
