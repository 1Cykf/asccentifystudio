import { Cta } from "../../components/Cta";
import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { Testimonials } from "../../components/Testimonials";
import { TrustedLogos } from "../../components/TrustedLogos";
import { SplineBackground } from "../../components/home/SplineBackground";
import { ServiceFaqs } from "../../components/service/ServiceFaqs";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { WebsiteImpact } from "../../components/service/WebsiteImpact";
import { websiteDevelopmentCta, websiteDevelopmentFaqs, websiteDevelopmentImpact, websiteDevelopmentSteps } from "../../lib/content";
import { websiteDevelopmentMetadata, websiteDevelopmentSchema } from "../../lib/seo";

export const metadata = websiteDevelopmentMetadata;

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      {/* Fades out as the steps section scrolls up, as with About on the home page. */}
      <SplineBackground fadeTargetId="service-content" />

      <main className="relative z-1">
        <Hero
          lines={["Fast websites.", "One clear story.", "Unmistakably yours"]}
          lede="Websites designed and built to explain what you do, load fast and make it easy to get in touch."
          scrollTarget="trusted"
        />
        <TrustedLogos />
        <ServiceSteps id="service-content" {...websiteDevelopmentSteps} />
        <WebsiteImpact {...websiteDevelopmentImpact} />
        <Testimonials layout="service" />
        <ServiceFaqs {...websiteDevelopmentFaqs} />
        <Cta
          heading={
            <>
              {websiteDevelopmentCta.heading[0]} <br />
              {websiteDevelopmentCta.heading[1]}
            </>
          }
          lede={websiteDevelopmentCta.lede}
        />
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteDevelopmentSchema) }} />
    </>
  );
}
