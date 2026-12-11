import { Cta } from "../../components/Cta";
import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { Testimonials } from "../../components/Testimonials";
import { TrustedLogos } from "../../components/TrustedLogos";
import { PostingImpact } from "../../components/service/PostingImpact";
import { PlatformNames } from "../../components/service/PlatformNames";
import { ServiceFaqs } from "../../components/service/ServiceFaqs";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { creativePostingCta, creativePostingFaqs, creativePostingImpact, creativePostingSteps } from "../../lib/content";
import { creativePostingMetadata, creativePostingSchema } from "../../lib/seo";
import { SplineBackground } from "../../components/home/SplineBackground";

export const metadata = creativePostingMetadata;

export default function CreativePostingPage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      {/* Fades out as the steps section scrolls up, as with About on the home page. */}
      <SplineBackground fadeTargetId="service-content" />

      <main className="relative z-1">
        <Hero
          lines={["Planned posts.", "One visual system.", "Instantly yours"]}
          lede="Planned social media creatives that keep your brand recognisable in every post, story and reel."
          scrollTarget="trusted"
        />
        <TrustedLogos />
        <ServiceSteps id="service-content" {...creativePostingSteps} />
        <PostingImpact {...creativePostingImpact} />
        <Testimonials layout="service" />
        <ServiceFaqs {...creativePostingFaqs} />
        <Cta
          heading={
            <>
              {creativePostingCta.heading[0]} <br />
              {creativePostingCta.heading[1]} <span className="sr-only">{creativePostingCta.platforms.join(", ")}</span>
              <PlatformNames names={creativePostingCta.platforms} />
            </>
          }
          lede={creativePostingCta.lede}
        />
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(creativePostingSchema) }} />
    </>
  );
}
