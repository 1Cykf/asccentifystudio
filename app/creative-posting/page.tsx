import type { Metadata } from "next";
import { Cta } from "../../components/Cta";
import { Footer } from "../../components/Footer";
import { Hero } from "../../components/Hero";
import { ScrollEffects } from "../../components/ScrollEffects";
import { SiteNav } from "../../components/SiteNav";
import { TrustedLogos } from "../../components/TrustedLogos";
import { ServiceSteps } from "../../components/service/ServiceSteps";
import { creativePostingSteps } from "../../lib/content";
import { SplineBackground } from "../../components/home/SplineBackground";
import "../../styles/chrome.css";
import "../../styles/footer.css";
import "../../styles/hero.css";
import "../../styles/home.css";
import "../../styles/service.css";
import "../../styles/services-menu.css";

const title = "Creative Posting · Asccentify Studio";
const description =
  "Planned social media creatives for startups and brands worldwide, designed in Gurugram so your brand looks the same in every post, story and carousel.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/creative-posting" },
  openGraph: {
    type: "website",
    url: "/creative-posting",
    title,
    description,
    images: [{ url: "/images/brand/og.png", alt: "Asccentify Studio" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/brand/og.png"] },
};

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
    </>
  );
}
