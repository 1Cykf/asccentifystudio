import type { Metadata } from "next";
import { Footer } from "../../components/Footer";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { CalEmbed } from "../../components/contact/CalEmbed";
import { ExpectCards } from "../../components/contact/ExpectCards";
import { Faqs } from "../../components/contact/Faqs";
import { Testimonials } from "../../components/contact/Testimonials";
import { contactHeading, eyebrowSmall } from "../../components/ui";
import { contactMeta, faqs } from "../../lib/contact";
import { trustedTeams } from "../../lib/content";

export const metadata: Metadata = {
  title: { absolute: contactMeta.title },
  description: contactMeta.description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: contactMeta.title,
    description: contactMeta.description,
    images: "/images/brand/og.png",
  },
  twitter: { card: "summary_large_image", title: contactMeta.title, description: contactMeta.description },
};

const logoWidth = {
  outsmartt: "w-[min(100%,210px)] max-desktop:w-[min(100%,155px)] max-tablet:w-[min(100%,126px)]",
  thumbpin: "w-[min(100%,195px)] max-desktop:w-[min(100%,148px)] max-tablet:w-[min(100%,126px)]",
  scale: "w-[min(100%,210px)] max-desktop:w-[min(100%,160px)] max-tablet:w-[min(100%,138px)]",
  loopcv: "w-[min(100%,134px)] max-desktop:w-[min(100%,106px)] max-tablet:w-[min(100%,94px)]",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />

      <main className="relative z-1 mx-auto flex max-w-[1128px] flex-col gap-12 px-6 pb-12 max-tablet:gap-10 max-tablet:pb-14">
        <section className="flex flex-col items-center pt-36 text-center max-tablet:pt-24" aria-labelledby="contact-title" data-section="Intro">
          <p className={eyebrowSmall} data-reveal>
            Discovery call
          </p>
          <h1 id="contact-title" className={`${contactHeading} mt-6 max-tablet:mt-4`} data-reveal>
            Ready for a change?
          </h1>
          <p className="mt-5 max-w-160 font-headline text-[19.44px] leading-[1.45] font-extralight max-tablet:mt-5.75 max-tablet:text-[16px]" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
            Making something can seem easy. Knowing what’s right, what isn’t and why takes expertise.
          </p>
        </section>

        <section aria-label="Book a discovery call" data-section="Book a call">
          <CalEmbed />
        </section>

        <section className="flex flex-col items-center gap-10 pt-7 pb-2 max-tablet:gap-7 max-tablet:pt-4" aria-labelledby="expect-heading" data-section="The call">
          <div className="flex flex-col items-center gap-4.5 text-center" data-reveal>
            <p className={eyebrowSmall}>What to expect</p>
            <h2 id="expect-heading" className={`${contactHeading} max-w-160 text-balance`}>
              What happens on the call
            </h2>
          </div>
          <ExpectCards />
        </section>

        <section className="flex flex-col gap-8 pt-14 pb-2 max-tablet:gap-6.5 max-tablet:pt-10" aria-labelledby="contact-trusted-heading" data-section="Clients">
          <h2 id="contact-trusted-heading" className="text-center font-mono text-[11px] leading-[1.5] font-normal tracking-[0.1em] max-tablet:text-[10px] max-tablet:tracking-[0.08em]" data-reveal>
            TRUSTED BY TEAMS WE&apos;VE WORKED WITH
          </h2>
          <ul className="mx-auto grid w-full max-w-280 grid-cols-4 items-center max-tablet:grid-cols-2 max-tablet:gap-y-7" data-reveal>
            {trustedTeams.map((t) => (
              <li key={t.name} className="flex min-h-14.5 min-w-0 items-center justify-center border-mist/16 px-5.5 not-first:border-l max-desktop:min-h-13 max-desktop:px-3.5 max-tablet:min-h-12.5 max-tablet:px-2.5 max-tablet:odd:border-l-0">
                <img className={logoWidth[t.logo]} src={t.src} alt={t.name} width={t.width} height={t.height} />
              </li>
            ))}
          </ul>
        </section>

        <Testimonials />

        <section className="grid grid-cols-[minmax(240px,0.78fr)_minmax(0,1.45fr)] items-start gap-14 pt-18 pb-10 max-laptop:grid-cols-1 max-laptop:gap-8 max-tablet:gap-7 max-tablet:pt-12 max-tablet:pb-6" aria-labelledby="faq-heading" data-section="FAQs">
          <div className="sticky top-28 flex min-w-0 flex-col items-start gap-4 max-laptop:static" data-reveal>
            <p className={eyebrowSmall}>FAQs</p>
            <h2 id="faq-heading" className={`${contactHeading} tracking-[-0.02em]`}>
              Before you book
            </h2>
            <p className="mt-1 max-w-[30ch] text-[15px] leading-[1.6] font-light text-muted">Everything you might want to check before hopping on a call with us.</p>
          </div>
          <Faqs />
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
