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
import { button, eyebrow, pageWidth } from "../components/ui";
import { recentWork, stats } from "../lib/content";
import { homeMetadata, websiteSchema } from "../lib/seo";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <ScrollEffects />
      <SiteNav />
      <SplineBackground fadeTargetId="about" />

      <main className="relative z-1">
        <Hero
          lines={["One vision.", "Clear direction.", "Complete execution"]}
          lede="A consistent creative vision across digital experiences, web applications, and brand creatives."
          scrollTarget="trusted"
        />

        <TrustedLogos />

        <section id="about" className={`${pageWidth} grid grid-cols-[333px_1fr] items-start pt-6 max-desktop:grid-cols-[1fr_3fr] max-tablet:mt-8 max-tablet:grid-cols-1 max-tablet:gap-6 max-tablet:pt-2 max-tablet:pb-15`} aria-labelledby="about-heading" data-section="About">
          <h2 id="about-heading" className={`${eyebrow} pt-3 max-tablet:pt-0`} data-reveal>
            About us
          </h2>
          <div>
            <p className="max-w-[906px] text-[20.16px] leading-[1.88] tracking-[0.022em] text-bright/90 max-desktop:text-[18px] max-tablet:text-[17px] max-tablet:leading-[1.82] max-tablet:tracking-[0.02em] max-tablet:[word-spacing:0.05em]" data-reveal>
              We&apos;re a multidisciplinary creative agency with 10 years of experience helping startups and established
              brands translate business goals into distinctive visual identities and digital experiences. From creative
              direction to design and development, we bring every part
              <span className="max-tablet:hidden">
                {" "}of a project together with a consistent vision. In a landscape increasingly shaped by shortcuts and
                sameness, we create thoughtful, purposeful work rooted in what makes each brand unique and built to deliver
                lasting value.
              </span>
              <span className="hidden max-tablet:inline"> together...</span>
            </p>
            <dl className="mt-30 grid grid-cols-[repeat(3,minmax(0,206px))] gap-x-[139px] max-desktop:mt-24 max-desktop:grid-cols-3 max-desktop:gap-x-8 max-tablet:mt-12.75 max-tablet:grid-cols-1 max-tablet:gap-12">
              {stats.map((s, i) => (
                <div key={s.label} className="flex flex-col-reverse justify-end gap-3 max-tablet:gap-3.25" data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
                  <dt className="text-[18px] leading-[1.6] max-tablet:text-[16.02px]">{s.label}</dt>
                  <dd className="flex flex-col">
                    <CountUp value={s.value} />
                    <span className="mt-3.25 block h-px w-full bg-mist/32 max-tablet:mt-3" aria-hidden="true" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Services />

        <section className={`${pageWidth} mt-37.5 max-desktop:mt-30 max-tablet:mt-32 max-tablet:pt-5`} aria-labelledby="work-heading" data-section="Work">
          <h2 id="work-heading" className={eyebrow} data-reveal>
            Recent work
          </h2>
          <ul className="mt-16 flex flex-col gap-12 max-tablet:mt-11 max-tablet:gap-6">
            {recentWork.map((w) => {
              const external = w.href.startsWith("http");
              return (
                <li key={w.href} className="sticky top-26.5 h-[70vh] min-h-115 max-desktop:top-24 max-tablet:top-19 max-tablet:min-h-130" data-stack-card>
                  <a className="group/card grid h-full origin-top grid-cols-[60fr_40fr] overflow-hidden rounded-2xl shadow-stack will-change-transform max-tablet:grid-cols-1 max-tablet:grid-rows-[minmax(0,1fr)_auto]" href={w.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <span className="relative overflow-hidden bg-[#111]">
                      <img
                        className="absolute inset-0 size-full object-cover transition-[scale] duration-900 ease-out group-hover/card:scale-103"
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
                    <span className="flex flex-col items-start justify-between bg-panel/95 px-12 pt-10 pb-12 backdrop-blur-[10px] max-desktop:p-8 max-tablet:gap-7 max-tablet:px-5 max-tablet:pt-5 max-tablet:pb-6">
                      <span className="flex flex-col gap-8 max-tablet:gap-3.5">
                        <span className="text-[18px] leading-[1.6] max-tablet:text-[16px]">{w.label}</span>
                        <span className="font-headline text-[36.72px] leading-[1.1] font-extralight max-desktop:text-[30px] max-tablet:text-[23.94px]">{w.title}</span>
                      </span>
                      <span className={button("card")}>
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
