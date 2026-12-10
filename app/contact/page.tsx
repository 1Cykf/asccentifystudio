import type { Metadata } from "next";
import { Footer } from "../../components/Footer";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { CalEmbed } from "../../components/contact/CalEmbed";
import { ExpectCards } from "../../components/contact/ExpectCards";
import { Faqs } from "../../components/contact/Faqs";
import { Testimonials } from "../../components/contact/Testimonials";
import { contactMeta, faqs } from "../../lib/contact";
import { trustedTeams } from "../../lib/content";
import "../../styles/chrome.css";
import "../../styles/contact.css";
import "../../styles/footer.css";
import "../../styles/services-menu.css";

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

      <main className="contact">
        <section className="contact-hero" aria-labelledby="contact-title" data-section="Intro">
          <p className="eyebrow contact-eyebrow" data-reveal>
            Discovery call
          </p>
          <h1 id="contact-title" className="contact-hero__title" data-reveal>
            Ready for a change?
          </h1>
          <p className="contact-hero__lede" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
            Making something can seem easy. Knowing what’s right, what isn’t and why takes expertise.
          </p>
        </section>

        <section className="contact-booking" aria-label="Book a discovery call" data-section="Book a call">
          <CalEmbed />
        </section>

        <section className="expect" aria-labelledby="expect-heading" data-section="The call">
          <div className="expect__head" data-reveal>
            <p className="eyebrow contact-eyebrow">What to expect</p>
            <h2 id="expect-heading" className="contact-heading expect__heading">
              What happens on the call
            </h2>
          </div>
          <ExpectCards />
        </section>

        <section className="contact-trusted" aria-labelledby="contact-trusted-heading" data-section="Clients">
          <h2 id="contact-trusted-heading" className="contact-trusted__heading" data-reveal>
            TRUSTED BY TEAMS WE&apos;VE WORKED WITH
          </h2>
          <ul className="contact-trusted__logos" data-reveal>
            {trustedTeams.map((t) => (
              <li key={t.name} className="contact-trusted__brand">
                <img className={t.className} src={t.src} alt={t.name} width={t.width} height={t.height} />
              </li>
            ))}
          </ul>
        </section>

        <Testimonials />

        <section className="faq" aria-labelledby="faq-heading" data-section="FAQs">
          <div className="faq__head" data-reveal>
            <p className="eyebrow contact-eyebrow">FAQs</p>
            <h2 id="faq-heading" className="contact-heading">
              Before you book
            </h2>
            <p className="faq__sub">Everything you might want to check before hopping on a call with us.</p>
          </div>
          <Faqs />
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
