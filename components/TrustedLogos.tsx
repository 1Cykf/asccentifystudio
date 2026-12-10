import { trustedTeams } from "../lib/content";

/** "Trusted by teams we've worked with" logo strip, shared by the home and service pages. */
export function TrustedLogos() {
  return (
    <section id="trusted" className="trusted" aria-labelledby="trusted-heading" data-section="Clients">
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
  );
}
