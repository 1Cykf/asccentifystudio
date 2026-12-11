import type { ReactNode } from "react";
import { RollText } from "./RollText";
import { button, pageWidth } from "./ui";

const rule = "col-span-full h-px w-full border-0 bg-ink/14";

type CtaProps = {
  heading?: ReactNode;
  lede?: string;
};

/** White closing call-to-action shared by the home and service pages. Service pages can pass their own heading and intro. */
export function Cta({
  heading = "Your business is better than it looks.",
  lede = "You bring the challenge, we take care of defining and delivering the right solution.",
}: CtaProps) {
  return (
    <section className="mt-35 bg-paper py-16 text-ink max-desktop:mt-30 max-tablet:mt-34" data-nav-theme="light" aria-labelledby="cta-heading" data-section="Get in touch">
      <div className={`${pageWidth} grid grid-cols-[minmax(0,681px)_minmax(0,1fr)] items-end gap-x-32 max-desktop:grid-cols-2 max-desktop:gap-x-12 max-tablet:grid-cols-1`}>
        <h2 id="cta-heading" className="col-1 font-headline text-[83.7px] leading-[1.1] font-extralight max-desktop:text-[60px] max-tablet:text-[34.32px] max-tablet:leading-[1.12]" data-reveal>
          {heading}
        </h2>
        <p className="col-2 max-w-[430px] pb-2 font-headline text-[25.2px] leading-[1.4] font-extralight max-desktop:text-[22px] max-tablet:col-1 max-tablet:mt-6 max-tablet:pb-0 max-tablet:text-[19.8px]" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
          {lede}
        </p>
        <hr className={`${rule} my-16 max-tablet:mt-10.5 max-tablet:mb-8`} />
        <p className="col-1 self-center text-[18px] leading-[1.6] max-tablet:text-[16px]" data-reveal>
          Ready for a change? We’re open to focused projects, ongoing collaborations and dedicated partnerships.
        </p>
        <a className={`${button("default", "dark")} col-2 self-center justify-self-start max-tablet:col-1 max-tablet:mt-8`} href="/contact" data-reveal>
          <RollText>Talk to an expert</RollText>
        </a>
        <hr className={`${rule} mt-16 max-tablet:mt-10`} />
      </div>
    </section>
  );
}
