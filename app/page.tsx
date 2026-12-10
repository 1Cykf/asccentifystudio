import { Footer } from "../components/Footer";
import { RollText } from "../components/RollText";
import { ScrollEffects } from "../components/ScrollEffects";
import { SiteNav } from "../components/SiteNav";
import { CardStackEffect } from "../components/home/CardStackEffect";
import { CountUp } from "../components/home/CountUp";
import { Services } from "../components/home/Services";
import { SplineBackground } from "../components/home/SplineBackground";
import { recentWork, stats, trustedTeams } from "../lib/content";
import { homeMetadata, websiteSchema } from "../lib/seo";
import "../styles/chrome.css";
import "../styles/footer.css";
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
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <h1 id="hero-title" className="hero__title" data-reveal>
              One vision.
              <br />
              Clear direction.
              <br />
              Complete execution
            </h1>
            <div className="hero__row" data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
              <p className="hero__lede">
                A consistent creative vision across digital experiences, web applications, and brand creatives.
              </p>
              <a className="btn" href="/contact">
                <RollText>Talk to an expert</RollText>
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#trusted" aria-label="Scroll down">
            <span className="scroll-cue__mouse">
              <span className="scroll-cue__dot" />
            </span>
          </a>
        </section>

        <section id="trusted" className="trusted" aria-labelledby="trusted-heading">
          <h2 id="trusted-heading" className="trusted__heading" data-reveal>
            TRUSTED BY TEAMS WE&apos;VE WORKED WITH
          </h2>
          <ul className="trusted__logos" data-reveal>
            {trustedTeams.map((t) => (
              <li key={t.name} className="trusted__brand">
                <img className={t.className} src={t.src} alt={t.name} width={t.width} height={t.height} />
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="about page-width" aria-labelledby="about-heading">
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

        <section className="work page-width" aria-labelledby="work-heading">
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

        <section className="cta" data-nav-theme="light" aria-labelledby="cta-heading">
          <div className="cta__inner page-width">
            <h2 id="cta-heading" className="cta__title" data-reveal>
              Your business is better than it looks.
            </h2>
            <p className="cta__lede" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
              You bring the challenge, we take care of defining and delivering the right solution.
            </p>
            <hr className="cta__rule" />
            <p className="cta__note" data-reveal>
              Ready for a change? We’re open to focused projects, ongoing collaborations and dedicated partnerships.
            </p>
            <a className="btn btn--dark cta__btn" href="/contact" data-reveal>
              <RollText>Talk to an expert</RollText>
            </a>
            <hr className="cta__rule cta__rule--end" />
          </div>
        </section>
      </main>

      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
    </>
  );
}
