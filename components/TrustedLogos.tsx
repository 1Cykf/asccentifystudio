import { trustedTeams } from "../lib/content";

const logoWidth = {
  outsmartt: "w-[min(100%,210px)] max-desktop:w-[min(100%,155px)] max-tablet:w-[min(100%,147px)]",
  thumbpin: "w-[min(100%,195px)] max-desktop:w-[min(100%,148px)] max-tablet:w-[min(100%,147px)]",
  scale: "w-[min(100%,210px)] max-desktop:w-[min(100%,160px)] max-tablet:w-[min(100%,131px)]",
  loopcv: "w-[min(100%,134px)] max-desktop:w-[min(100%,106px)] max-tablet:w-[min(100%,90px)]",
};

/** "Trusted by teams we've worked with" logo strip, shared by the home and service pages. */
export function TrustedLogos() {
  return (
    <section id="trusted" className="flex flex-col gap-9 px-6 pt-28 pb-31 max-desktop:gap-7.5 max-desktop:pt-22 max-desktop:pb-24 max-tablet:mt-8 max-tablet:gap-8 max-tablet:pt-10 max-tablet:pb-8" aria-labelledby="trusted-heading" data-section="Clients">
      <h2 id="trusted-heading" className="text-center font-mono text-[11px] leading-[1.5] font-normal tracking-[0.1em] max-tablet:text-[9.5px] max-tablet:tracking-[0.05em]" data-reveal>
        TRUSTED BY TEAMS WE&apos;VE WORKED WITH
      </h2>
      <ul className="mx-auto grid w-full max-w-280 grid-cols-4 items-center max-tablet:grid-cols-2 max-tablet:gap-y-7.5" data-reveal>
        {trustedTeams.map((t) => (
          <li key={t.name} className="flex min-h-16 min-w-0 items-center justify-center border-mist/32 px-5.5 not-first:border-l max-desktop:min-h-14 max-desktop:px-3.5 max-tablet:min-h-13.5 max-tablet:px-3 max-tablet:odd:border-l-0">
            <img className={logoWidth[t.logo]} src={t.src} alt={t.name} width={t.width} height={t.height} />
          </li>
        ))}
      </ul>
    </section>
  );
}
