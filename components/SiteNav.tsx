"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "../lib/content";
import { RollText } from "./RollText";
import { button } from "./ui";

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

// Services dropdown. `menu-light:` styles apply when it opens over a light section; the ::before strip
// bridges the gap to the nav link, so moving the pointer diagonally doesn't close it.
const servicesMenu =
  "pointer-events-none fixed top-17.5 left-1/2 z-40 grid w-[min(860px,calc(100vw-32px))] -translate-x-1/2 -translate-y-2 scale-[0.985] grid-cols-[minmax(0,1.45fr)_minmax(248px,0.85fr)] gap-4.5 rounded-2xl border border-mist/16 bg-ink-soft/96 p-5 opacity-0 " +
  "shadow-[0_28px_64px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-[18px] " +
  "[transition:opacity_0.2s_cubic-bezier(0.16,1,0.3,1),translate_0.22s_cubic-bezier(0.16,1,0.3,1),scale_0.22s_cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none max-tablet:hidden " +
  "before:absolute before:inset-x-0 before:-top-4.5 before:h-4.5 " +
  "data-[open=true]:pointer-events-auto data-[open=true]:translate-y-0 data-[open=true]:scale-100 data-[open=true]:opacity-100 " +
  "menu-light:border-panel/12 menu-light:bg-[rgba(252,252,253,0.97)] menu-light:shadow-[0_24px_56px_rgba(0,0,0,0.14)]";
const menuItem =
  "group/item flex items-start gap-3 rounded-[11px] border border-transparent px-3.5 py-3.25 " +
  "[transition:background-color_0.22s_ease,border-color_0.22s_ease,translate_0.28s_var(--ease-out)] " +
  "hocus:translate-x-1 hocus:border-mist/13 hocus:bg-mist/6 focus-visible:outline-none " +
  "menu-light:hocus:border-panel/10 menu-light:hocus:bg-panel/4.5";
const menuIcon =
  "mt-px flex size-9 flex-none items-center justify-center rounded-full border border-mist/16 bg-[#131618] text-mist " +
  "[transition:border-color_0.24s_ease,color_0.24s_ease,background-color_0.24s_ease,box-shadow_0.28s_var(--ease-out),scale_0.28s_var(--ease-out)] " +
  "group-hocus/item:scale-106 group-hocus/item:border-title group-hocus/item:bg-paper/8 group-hocus/item:text-title group-hocus/item:shadow-[0_0_0_4px_rgba(255,255,255,0.06),0_0_18px_rgba(229,233,234,0.16)] " +
  "menu-light:border-panel/12 menu-light:bg-[#f1f3f4] menu-light:text-panel " +
  "menu-light:group-hocus/item:border-panel menu-light:group-hocus/item:bg-panel/6 menu-light:group-hocus/item:text-panel menu-light:group-hocus/item:shadow-[0_0_0_4px_rgba(18,21,22,0.05),0_0_14px_rgba(18,21,22,0.1)]";
const menuSide =
  "relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-mist/13 bg-[linear-gradient(180deg,#131618_0%,#0d0f11_100%)] p-5 " +
  "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_18%_12%,rgba(201,208,210,0.09)_0%,transparent_58%)] " +
  "menu-light:border-panel/10 menu-light:bg-[linear-gradient(180deg,#f3f5f6_0%,#eaedef_100%)] " +
  "menu-light:before:bg-[radial-gradient(circle_at_18%_12%,rgba(18,21,22,0.05)_0%,transparent_58%)]";
const burgerBar =
  "block h-[1.5px] rounded-[2px] bg-mist [transition:translate_0.3s_var(--ease-out),rotate_0.3s_var(--ease-out),opacity_0.2s]";
const mobileLink = "block font-headline text-[44px] leading-[1.1] font-extralight text-bright";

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
    <header className="group/nav fixed inset-x-0 top-0 z-30 text-mist" data-open={menuOpen || undefined}>
      <div className="relative flex h-19 items-center justify-between border-b border-transparent pr-6 pl-9 transition-[background-color,border-color] duration-250 ease-out max-tablet:h-16 max-tablet:pr-5 max-tablet:pl-6 over-light:border-ink-soft/8 over-light:bg-paper/90 over-light:backdrop-blur-[12px]">
        <a className="inline-flex h-9.5 items-center gap-2.5 max-tablet:h-7.5 max-tablet:gap-2" href="/" aria-label="Asccentify Studio home">
          <img src="/images/brand/logo.png" alt="" width={40} height={29} className="h-7.25 w-10 scale-122 object-contain transition-[filter] duration-250 ease-out max-tablet:h-5.75 max-tablet:w-8 over-light:brightness-0" />
          <span className="font-wordmark text-[21px] leading-none font-semibold tracking-[-0.025em] whitespace-nowrap transition-[color] duration-250 ease-out max-tablet:text-[16.5px] over-light:text-ink-soft">Asccentify Studio</span>
        </a>

        <button
          type="button"
          className="group/services absolute top-1/2 left-1/2 inline-flex -translate-1/2 cursor-pointer items-center gap-1.5 px-1 py-2 text-[14.94px] font-normal tracking-[0.1em] text-mist uppercase hover:text-paper aria-expanded:text-paper max-tablet:hidden over-light:text-ink-soft"
          aria-expanded={servicesOpen}
          aria-controls="services-menu"
          onClick={() => (servicesOpen ? setServicesOpen(false) : openServices())}
          onPointerEnter={openServices}
          onPointerLeave={closeServicesSoon}
        >
          <RollText>Services</RollText>
          <svg className="size-2.25 transition-[rotate] duration-240 ease-out group-aria-expanded/services:rotate-180 motion-reduce:transition-none" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.25 6 7.75 9.5 4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <a className={`${button("nav", "nav")} max-tablet:hidden`} href="/contact">
          <span className="inline-flex items-center" aria-hidden="true">
            {AVATARS.slice(0, 3).map((src) => (
              <span key={src} className="size-6 overflow-hidden rounded-full border-2 border-mist bg-[#1a1e20] not-first:-ml-1.75 over-light:border-ink-soft">
                <img src={src} alt="" width={24} height={24} className="size-full object-cover object-[center_20%]" />
              </span>
            ))}
          </span>
          <RollText>Talk to an expert</RollText>
        </a>

        <button
          type="button"
          className="-mr-1.5 hidden size-10 cursor-pointer flex-col justify-center gap-1.5 px-1.5 max-tablet:inline-flex over-light:brightness-0"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`${burgerBar} group-data-open/nav:translate-y-[7.5px] group-data-open/nav:rotate-45`} />
          <span className={`${burgerBar} group-data-open/nav:opacity-0`} />
          <span className={`${burgerBar} group-data-open/nav:-translate-y-[7.5px] group-data-open/nav:-rotate-45`} />
        </button>
      </div>

      <div
        id="services-menu"
        className={servicesMenu}
        role="region"
        aria-label="Services navigation"
        data-open={servicesOpen}
        data-theme={menuTheme}
        onPointerEnter={openServices}
        onPointerLeave={closeServicesSoon}
      >
        <div className="flex min-w-0 flex-col justify-center">
          <div className="grid grid-cols-2 gap-2.5">
            {services.map((s) => (
              <a key={s.href} className={menuItem} href={s.href} tabIndex={servicesOpen ? 0 : -1}>
                <span className={menuIcon}>{ICONS[s.href]}</span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[15px] leading-[1.25] font-normal text-title menu-light:text-panel">{s.title}</span>
                  <span className="text-[12.5px] leading-[1.45] font-light text-mist/68 menu-light:text-panel/66">{s.menuBlurb}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className={menuSide}>
          <div className="relative z-1 flex flex-col gap-3">
            <span className="font-mono text-[10px] font-normal tracking-[0.16em] text-muted uppercase menu-light:text-[#5a6366]">Not sure where to start?</span>
            <div className="flex items-center">
              {AVATARS.map((src) => (
                <span key={src} className="inline-flex size-8.5 items-center justify-center overflow-hidden rounded-full border border-mist/16 bg-[#1a1e20] shadow-[0_0_0_2px_#111416] not-first:-ml-1.5 menu-light:border-panel/12 menu-light:bg-paper menu-light:shadow-[0_0_0_2px_#f0f2f4]">
                  <img src={src} alt="" width={48} height={48} className="size-full object-cover object-[center_20%]" />
                </span>
              ))}
            </div>
            <h3 className="font-headline text-[19px] leading-[1.2] font-normal text-title menu-light:text-panel">Plan your next digital build</h3>
            <p className="text-[12.8px] leading-[1.48] font-light text-mist/68 menu-light:text-panel/66">
              Book a 30-min discovery call. We look at what you have and map out what to build first.
            </p>
          </div>
          <a className="group/cta relative z-1 inline-flex h-12 w-full items-center justify-center rounded-lg bg-mist px-5 text-[14.5px] leading-[1.2] font-normal tracking-[0.1em] whitespace-nowrap text-ink uppercase [transition:translate_0.28s_var(--ease-out),scale_0.28s_var(--ease-out),opacity_0.2s_ease] hover:-translate-y-0.5 hover:opacity-94 active:translate-y-0 active:scale-97 menu-light:bg-ink menu-light:text-paper" href="/contact" tabIndex={servicesOpen ? 0 : -1}>
            <span className="relative block h-[1.2em] overflow-hidden leading-[1.2em]">
              <span className="block transition-[translate] duration-420 ease-out group-hover/cta:-translate-y-[115%]">Talk to an expert</span>
              <span className="absolute top-0 left-0 block translate-y-[115%] transition-[translate] duration-420 ease-out group-hover/cta:translate-y-0" aria-hidden="true">
                Talk to an expert
              </span>
            </span>
          </a>
        </div>
      </div>

      <nav id="mobile-menu" className="fixed inset-0 -z-1 flex h-dvh animate-menu-in flex-col justify-between overflow-y-auto overscroll-contain bg-ink/72 px-6 pt-24 pb-10 backdrop-blur-[24px] motion-reduce:animate-none" aria-label="Menu" hidden={!menuOpen}>
        <div>
          <p className={mobileLink}>Services</p>
          <ul className="mt-4.5 border-b border-mist/16 pb-7">
            {services.map((s) => (
              <li key={s.href}>
                <a className="flex items-center gap-3 py-2 text-[15px] font-normal" href={s.href} onClick={() => setMenuOpen(false)}>
                  <span className="inline-flex opacity-85">{ICONS[s.href]}</span>
                  <span>{s.title}</span>
                  <span className="ml-auto text-[13px] text-muted" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className={`${mobileLink} border-b border-mist/16 py-5.5 last:border-b-0`} href="/work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
          <a className={`${mobileLink} border-b border-mist/16 py-5.5 last:border-b-0`} href="/about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
        <a className={`${button("default", "white")} mt-8 self-end`} href="/contact" onClick={() => setMenuOpen(false)}>
          <RollText>Talk to an expert</RollText>
        </a>
      </nav>
    </header>
  );
}
