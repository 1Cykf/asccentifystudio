import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { TrustedLogos } from "../../components/TrustedLogos";
import { SplineBackground } from "../../components/home/SplineBackground";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { websiteDevelopmentSteps } from "../../lib/content";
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
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteDevelopmentSchema) }} />
    </>
  );
}
