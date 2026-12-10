"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "../lib/content";
import { RollText } from "./RollText";

const AVATARS = [1, 2, 3, 4].map((n) => `/images/team/avatar-${n}.webp`);

const ICONS: Record<string, React.ReactNode> = {
  "/creative-posting": (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="5.5" height="5.5" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
      <rect x="10" y="2.5" width="5.5" height="5.5" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
      <rect x="2.5" y="10" width="5.5" height="5.5" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12.75 10.2v5.1M10.2 12.75h5.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  "/website-development": (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M6.2 5.4 2.6 9l3.6 3.6M11.8 5.4 15.4 9l-3.6 3.6M10 4.2 8 13.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "/app-development": (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="5" y="2.25" width="8" height="13.5" rx="1.8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.8 13.25h2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  "/product-design": (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.75" width="13" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 6.75h13M7.25 6.75v8.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
};

export function SiteNav() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTheme, setMenuTheme] = useState<"dark" | "light">("dark");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const openServices = useCallback(() => {
    clearTimeout(closeTimer.current);
    if (window.innerWidth < 810) return;
    setMenuTheme(document.documentElement.hasAttribute("data-over-light") ? "light" : "dark");
    setServicesOpen(true);
  }, []);
  const closeServicesSoon = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServicesOpen(false);
      setMenuOpen(false);
    };
    const onScroll = () => setServicesOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock page scroll while the mobile menu covers the screen.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-menu-open", menuOpen);
    if (!menuOpen) return;
    const close = () => window.innerWidth >= 810 && setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, [menuOpen]);

  return (
    <header className="nav" data-open={menuOpen || undefined}>
      <div className="nav__bar">
        <a className="nav__logo" href="/" aria-label="Asccentify Studio home">
          <img src="/images/brand/logo.png" alt="" width={40} height={29} />
          <span className="nav__wordmark">Asccentify Studio</span>
        </a>

        <button
          type="button"
          className="nav__services"
          aria-expanded={servicesOpen}
          aria-controls="services-menu"
          onClick={() => (servicesOpen ? setServicesOpen(false) : openServices())}
          onPointerEnter={openServices}
          onPointerLeave={closeServicesSoon}
        >
          <RollText>Services</RollText>
          <svg className="nav-services-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.25 6 7.75 9.5 4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <a className="btn nav__cta" href="/contact">
          <span className="nav__avatars" aria-hidden="true">
            {AVATARS.slice(0, 3).map((src) => (
              <span key={src} className="nav__avatar">
                <img src={src} alt="" width={24} height={24} />
              </span>
            ))}
          </span>
          <RollText>Talk to an expert</RollText>
        </a>

        <button
          type="button"
          className="nav__burger"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="services-menu"
        className="services-menu"
        role="region"
        aria-label="Services navigation"
        data-open={servicesOpen}
        data-theme={menuTheme}
        onPointerEnter={openServices}
        onPointerLeave={closeServicesSoon}
      >
        <div className="asc-dd-left">
          <div className="asc-dd-grid">
            {services.map((s) => (
              <a key={s.href} className="asc-dd-item" href={s.href} tabIndex={servicesOpen ? 0 : -1}>
                <span className="asc-dd-icon">{ICONS[s.href]}</span>
                <span className="asc-dd-item-body">
                  <span className="asc-dd-item-title">{s.title}</span>
                  <span className="asc-dd-item-desc">{s.menuBlurb}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="asc-dd-side">
          <div className="asc-dd-side-top">
            <span className="asc-dd-kicker">Not sure where to start?</span>
            <div className="asc-dd-badges">
              {AVATARS.map((src) => (
                <span key={src} className="asc-dd-badge">
                  <img src={src} alt="" width={48} height={48} />
                </span>
              ))}
            </div>
            <h3 className="asc-dd-side-title">Plan your next digital build</h3>
            <p className="asc-dd-side-desc">
              Book a 30-min discovery call. We look at what you have and map out what to build first.
            </p>
          </div>
          <a className="asc-dd-cta" href="/contact" tabIndex={servicesOpen ? 0 : -1}>
            <span className="asc-dd-cta-roll">
              <span className="asc-dd-cta-line">Talk to an expert</span>
              <span className="asc-dd-cta-clone" aria-hidden="true">
                Talk to an expert
              </span>
            </span>
          </a>
        </div>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Menu" hidden={!menuOpen}>
        <div className="mobile-menu__body">
          <p className="mobile-menu__heading">Services</p>
          <ul className="mobile-menu__services">
            {services.map((s) => (
              <li key={s.href}>
                <a href={s.href} onClick={() => setMenuOpen(false)}>
                  <span className="mobile-menu__icon">{ICONS[s.href]}</span>
                  <span>{s.title}</span>
                  <span className="mobile-menu__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="mobile-menu__link" href="/work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
          <a className="mobile-menu__link" href="/about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
        <a className="btn mobile-menu__cta" href="/contact" onClick={() => setMenuOpen(false)}>
          <RollText>Talk to an expert</RollText>
        </a>
      </nav>
    </header>
  );
}
