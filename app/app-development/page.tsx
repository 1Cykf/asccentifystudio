import { Cta } from "../../components/Cta";
import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { Testimonials } from "../../components/Testimonials";
import { TrustedLogos } from "../../components/TrustedLogos";
import { SplineBackground } from "../../components/home/SplineBackground";
import { AppImpact } from "../../components/service/AppImpact";
import { ServiceFaqs } from "../../components/service/ServiceFaqs";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { appDevelopmentCta, appDevelopmentFaqs, appDevelopmentImpact, appDevelopmentSteps } from "../../lib/content";
import { appDevelopmentMetadata, appDevelopmentSchema } from "../../lib/seo";

export const metadata = appDevelopmentMetadata;

export default function AppDevelopmentPage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      {/* Fades out as the steps section scrolls up, as with About on the home page. */}
      <SplineBackground fadeTargetId="service-content" />

      <main className="relative z-1">
        <Hero
          lines={["Smooth apps.", "One clear flow.", "Genuinely useful"]}
          lede="iOS and Android apps designed and built around clear user flows, from the first screens to release."
          scrollTarget="trusted"
        />
        <TrustedLogos />
        <ServiceSteps id="service-content" {...appDevelopmentSteps} />
        <AppImpact {...appDevelopmentImpact} />
        <Testimonials layout="service" />
        <ServiceFaqs {...appDevelopmentFaqs} />
        <Cta
          heading={
            <>
              {appDevelopmentCta.heading[0]} <br />
              {appDevelopmentCta.heading[1]}
            </>
          }
          lede={appDevelopmentCta.lede}
        />
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appDevelopmentSchema) }} />
    </>
  );
}
