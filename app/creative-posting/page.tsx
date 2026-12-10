import { Cta } from "../../components/Cta";
import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { TrustedLogos } from "../../components/TrustedLogos";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { creativePostingSteps } from "../../lib/content";
import { creativePostingMetadata, creativePostingSchema } from "../../lib/seo";
import { SplineBackground } from "../../components/home/SplineBackground";
import "../../styles/chrome.css";
import "../../styles/footer.css";
import "../../styles/hero.css";
import "../../styles/home.css";
import "../../styles/service.css";
import "../../styles/services-menu.css";

export const metadata = creativePostingMetadata;

export default function CreativePostingPage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      {/* Fades out as the steps section scrolls up, as with About on the home page. */}
      <SplineBackground fadeTargetId="service-content" />

      <main className="home">
        <Hero
          lines={["Planned posts.", "One visual system.", "Instantly yours"]}
          lede="Planned social media creatives that keep your brand recognisable in every post, story and reel."
          scrollTarget="trusted"
        />
        <TrustedLogos />
        <ServiceSteps id="service-content" {...creativePostingSteps} />
        <Cta />
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(creativePostingSchema) }} />
    </>
  );
}
