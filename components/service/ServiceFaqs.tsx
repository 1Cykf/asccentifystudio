import { Faqs, type Faq } from "../Faqs";
import { eyebrow as eyebrowClass, pageWidth } from "../ui";

type ServiceFaqsProps = {
  eyebrow: string;
  heading: string;
  lede: string;
  items: readonly Faq[];
};

/** Questions section of a service page: heading stays in view on the left while the answers scroll on the right. */
export function ServiceFaqs({ eyebrow, heading, lede, items }: ServiceFaqsProps) {
  return (
    <section
      className={`${pageWidth} mt-35 grid grid-cols-[minmax(240px,0.78fr)_minmax(0,1.45fr)] items-start gap-14 max-desktop:mt-30 max-laptop:grid-cols-1 max-laptop:gap-8 max-tablet:mt-24 max-tablet:gap-7`}
      aria-labelledby="faq-heading"
      data-section={eyebrow}
    >
      <div className="sticky top-28 flex min-w-0 flex-col items-start gap-6 max-laptop:static max-tablet:gap-4.5" data-reveal>
        <p className={eyebrowClass}>{eyebrow}</p>
        <h2 id="faq-heading" className="font-headline text-[clamp(36px,4.2vw,63px)] leading-[1.08] font-extralight tracking-[-0.02em]">
          {heading}
        </h2>
        <p className="max-w-[34ch] text-[16px] leading-[1.6] font-light text-mist/78 max-tablet:text-[15px]">{lede}</p>
      </div>
      <Faqs items={items} />
    </section>
  );
}
