import { Cta } from "../components/Cta";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { RollText } from "../components/RollText";
import { ScrollEffects } from "../components/ScrollEffects";
import { SiteNav } from "../components/SiteNav";
import { TrustedLogos } from "../components/TrustedLogos";
import { CardStackEffect } from "../components/home/CardStackEffect";
import { CountUp } from "../components/home/CountUp";
import { Services } from "../components/home/Services";
import { SplineBackground } from "../components/home/SplineBackground";
import { recentWork, stats } from "../lib/content";
import { homeMetadata, websiteSchema } from "../lib/seo";
import "../styles/chrome.css";
import "../styles/footer.css";
import "../styles/hero.css";
import "../styles/home.css";
import "../styles/services-menu.css";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      <SplineBackground fadeTargetId="about" />

      <main className="home">
        <Hero
          lines={["One vision.", "Clear direction.", "Complete execution"]}
          lede="A consistent creative vision across digital experiences, web applications, and brand creatives."
          scrollTarget="trusted"
        />

        <TrustedLogos />

        <section id="about" className="about page-width" aria-labelledby="about-heading" data-section="About">
          <h2 id="about-heading" className="eyebrow about__label" data-reveal>
            About us
          </h2>
          <div className="about__body">
            <p className="about__text" data-reveal>
              We&apos;re a multidisciplinary creative agency with 10 years of experience helping startups and established
              brands translate business goals into distinctive visual identities and digital experiences. From creative
              direction to design and development, we bring every part
              <span className="about__more">
                {" "}of a project together with a consistent vision. In a landscape increasingly shaped by shortcuts and
                sameness, we create thoughtful, purposeful work rooted in what makes each brand unique and built to deliver
                lasting value.
              </span>
              <span className="about__less"> together...</span>
            </p>
            <dl className="stats">
              {stats.map((s, i) => (
                <div key={s.label} className="stat" data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
                  <dt className="stat__label">{s.label}</dt>
                  <dd>
                    <CountUp value={s.value} />
                    <span className="stat__rule" aria-hidden="true" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Services />

        <section className="work page-width" aria-labelledby="work-heading" data-section="Work">
          <h2 id="work-heading" className="eyebrow" data-reveal>
            Recent work
          </h2>
          <ul className="work__stack">
            {recentWork.map((w) => {
              const external = w.href.startsWith("http");
              return (
                <li key={w.href} className="work__slot" data-stack-card>
                  <a className="card" href={w.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <span className="card__media">
                      <img
                        src={`/images/work/${w.image}-1600.webp`}
                        srcSet={`/images/work/${w.image}-800.webp 800w, /images/work/${w.image}-1600.webp 1600w`}
                        sizes="(max-width: 809px) 100vw, 60vw"
                        alt={w.alt}
                        width={1600}
                        height={1195}
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="card__panel">
                      <span className="card__text">
                        <span className="card__label">{w.label}</span>
                        <span className="card__title">{w.title}</span>
                      </span>
                      <span className="btn card__btn">
                        <RollText>See project</RollText>
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <CardStackEffect selector="[data-stack-card]" />
        </section>

        <Cta />
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
    </>
  );
}
