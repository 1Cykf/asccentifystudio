import { RollText } from "./RollText";

/** White closing call-to-action shared by the home and service pages. */
export function Cta() {
  return (
    <section className="cta" data-nav-theme="light" aria-labelledby="cta-heading" data-section="Get in touch">
      <div className="cta__inner page-width">
        <h2 id="cta-heading" className="cta__title" data-reveal>
          Your business is better than it looks.
        </h2>
        <p className="cta__lede" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          You bring the challenge, we take care of defining and delivering the right solution.
        </p>
        <hr className="cta__rule" />
        <p className="cta__note" data-reveal>
          Ready for a change? We’re open to focused projects, ongoing collaborations and dedicated partnerships.
        </p>
        <a className="btn btn--dark cta__btn" href="/contact" data-reveal>
          <RollText>Talk to an expert</RollText>
        </a>
        <hr className="cta__rule cta__rule--end" />
      </div>
    </section>
  );
}
