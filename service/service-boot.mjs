/**
 * Clean unminified Framer bootstrapper for /service.
 * Reuses Framer's exact Loader, SmoothScroll, TopNav, MotionConfig, DarkPageTemplate,
 * and route hydration without editing any minified .mjs files or loading legacy /about copy.
 */
import {
    C as initReactRuntime,
    F as initBrowserEnv,
    M as startTransition,
    N as ReactFragment,
    T as useLayoutEffect,
    a as initReactDomLegacy,
    d as createElement,
    i as createPortal,
    k as useContext,
    n as initReactDomClient,
    r as createRoot,
    s as initJsxRuntime,
    t as hydrateRoot,
    y as useRef,
} from '/assets/react.B4lOa1lM.mjs';

import {
    T as motion,
    t as initMotion,
} from '/assets/motion.BuOgONYX.mjs';

import {
    $ as setRuntimeConfig,
    B as inferRouteFromPath,
    G as preloadCombinedCSS,
    H as initFramer,
    J as setABRoutes,
    K as markRenderComplete,
    Q as setFramerSiteId,
    U as lazy,
    V as preloadLazyModules,
    Y as rewriteBreakpoints,
    _t as withFX,
    bt as perfMeasure,
    f as LazyModule,
    h as FramerPageRouter,
    g as PropertyOverrides,
    l as LayoutVariantContext,
    m as MotionConfig,
    tt as initFramerEventHandling,
    u as FramerErrorBoundary,
} from '/assets/framer.Cma68-54.mjs';

import {
    D as initTopNav,
    Q as initSmoothScroll,
    a as initLoaderConstants,
    c as initFooter,
    d as initLoader,
    i as initWhitePageTemplate,
    n as initDarkPageTemplate,
    q as classQbbfG,
    r as WhitePageTemplate,
    t as DarkPageTemplate,
} from '/assets/toplevel-deps.BmJmBuJt.mjs';

// Initialize React & Framer runtime once (matching script_main order)
initBrowserEnv();
initFramer();
initReactRuntime();
initReactDomLegacy();
initReactDomClient();
initJsxRuntime();
initMotion();
initSmoothScroll();
initTopNav();
initLoader();
initLoaderConstants();
initFooter();
initDarkPageTemplate();
initWhitePageTemplate();

const MotionFooterDiv = withFX(motion.div);
const MotionFooter = motion.footer;

const FOOTER_ENTER_LOGO = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.97, skewX: 0, skewY: 0, x: 0, y: 16 };
const FOOTER_ENTER_COL = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.98, skewX: 0, skewY: 0, x: 0, y: 16 };
const FOOTER_EASE = [0.25, 0, 0, 1];
const FOOTER_T_LOGO = { delay: 0.1, duration: 1, ease: FOOTER_EASE, type: 'tween' };
const FOOTER_T_COL1 = { delay: 0.15, duration: 1, ease: FOOTER_EASE, type: 'tween' };
const FOOTER_T_COL2 = { delay: 0.2, duration: 1, ease: FOOTER_EASE, type: 'tween' };
const FOOTER_T_COL3 = { delay: 0.25, duration: 1, ease: FOOTER_EASE, type: 'tween' };

/**
 * Clean Footer matching framer-V3ncb (logo, typography, animations, spacing)
 * while omitting legacy studio location and email placeholders.
 */
function FooterInner({ variant = 'Desktop / Dark' }) {
    const isPhone = variant === 'Phone / Dark';
    const isTablet = variant === 'Tablet / Dark';
    const isSmallDesktop = variant === 'Small Desktop / Dark';

    const footerVariantClass = isPhone
        ? 'framer-v-18phvz7'
        : isTablet
            ? 'framer-v-1154vz6'
            : isSmallDesktop
                ? 'framer-v-1date80'
                : 'framer-v-1u16eva';

    const logoSmall = isPhone || isTablet;

    return createElement(
        MotionFooter,
        {
            className: `framer-V3ncb ${classQbbfG} framer-2li4W framer-lgSp2 framer-1u16eva ${footerVariantClass}`,
            'data-framer-name': variant,
            style: { maxWidth: '100%', width: '100%' },
        },
        createElement(
            MotionFooterDiv,
            {
                __framer__animate: { transition: FOOTER_T_LOGO },
                __framer__animateOnce: true,
                __framer__enter: FOOTER_ENTER_LOGO,
                __framer__styleAppearEffectEnabled: true,
                __framer__threshold: 0,
                className: 'framer-mmmv9a-container',
            },
            createElement(
                'a',
                {
                    className: `framer-UPOM4 framer-14uqd24 ${logoSmall ? 'framer-v-10udmyt' : 'framer-v-14uqd24'} framer-1af58iu`,
                    'data-framer-name': logoSmall ? 'White Small' : 'White',
                    href: '/',
                },
                createElement(
                    'div',
                    { className: 'framer-u17h4z', 'data-framer-name': 'White' },
                    createElement(
                        'div',
                        { className: 'framer-h8ofvn', 'data-framer-name': 'Logo Base', style: { transform: 'translate(-50%, -50%)' } },
                        createElement(
                            'div',
                            { style: { position: 'absolute', borderRadius: 'inherit', top: 0, right: 0, bottom: 0, left: 0 } },
                            createElement('img', {
                                decoding: 'async',
                                loading: 'lazy',
                                width: 183,
                                height: 40,
                                src: '/assets/asccentify-logo.png',
                                alt: 'Asccentify Studio home',
                                style: { display: 'block', width: '100%', height: '100%', borderRadius: 'inherit', objectPosition: 'center', objectFit: 'contain' },
                            })
                        )
                    )
                )
            )
        ),
        createElement(
            'div',
            { className: 'framer-1t7mq8j', 'data-framer-name': 'Stack' },
            createElement(
                'div',
                { className: 'framer-xgkafw' },
                createElement(
                    MotionFooterDiv,
                    {
                        __framer__animate: { transition: FOOTER_T_COL1 },
                        __framer__animateOnce: true,
                        __framer__enter: FOOTER_ENTER_COL,
                        __framer__styleAppearEffectEnabled: true,
                        __framer__threshold: 0,
                        className: 'framer-cq926z',
                        'data-framer-component-type': 'RichTextContainer',
                    },
                    createElement(
                        'p',
                        { className: 'framer-text framer-styles-preset-10b76zq', 'data-styles-preset': 'd_woQ9sIs', dir: 'auto' },
                        'Asccentify Studio'
                    )
                ),
                createElement(
                    MotionFooterDiv,
                    {
                        __framer__animate: { transition: FOOTER_T_COL2 },
                        __framer__animateOnce: true,
                        __framer__enter: FOOTER_ENTER_COL,
                        __framer__styleAppearEffectEnabled: true,
                        __framer__threshold: 0,
                        className: 'framer-14hl4sb',
                        'data-framer-component-type': 'RichTextContainer',
                    },
                    createElement(
                        'p',
                        { className: 'framer-text framer-styles-preset-10b76zq', 'data-styles-preset': 'd_woQ9sIs', dir: 'auto' },
                        'Get in touch:',
                        createElement('br', { className: 'framer-text' }),
                        createElement(
                            'a',
                            { className: 'framer-text framer-styles-preset-16vh2rd', 'data-styles-preset': 'NL2KJIFkE', href: '/contact' },
                            'talk to an expert'
                        )
                    )
                )
            ),
            createElement(
                MotionFooterDiv,
                {
                    __framer__animate: { transition: FOOTER_T_COL3 },
                    __framer__animateOnce: true,
                    __framer__enter: FOOTER_ENTER_COL,
                    __framer__styleAppearEffectEnabled: true,
                    __framer__threshold: 0,
                    className: 'framer-penlcb',
                    'data-framer-component-type': 'RichTextContainer',
                    style: { '--extracted-1w3ko1f': 'var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, rgba(201, 208, 210, 0.72))' },
                },
                createElement(
                    'p',
                    {
                        className: 'framer-text framer-styles-preset-10b76zq',
                        'data-styles-preset': 'd_woQ9sIs',
                        dir: 'auto',
                        style: { '--framer-text-alignment': isPhone ? 'start' : 'end' },
                    },
                    createElement(
                        'span',
                        {
                            className: 'framer-text',
                            style: { '--framer-text-color': 'var(--extracted-1w3ko1f, var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe, rgba(201, 208, 210, 0.72)))' },
                        },
                        '\u00a9 2026 Asccentify Studio, All rights reserved.'
                    ),
                    createElement('br', { className: 'framer-text' }),
                    createElement(
                        'a',
                        { className: 'framer-text framer-styles-preset-16vh2rd', 'data-styles-preset': 'NL2KJIFkE', href: '/pp' },
                        'Privacy Policy'
                    )
                )
            )
        )
    );
}

/**
 * Clean Footer matching framer-V3ncb with PropertyOverrides for breakpoint hydration parity.
 */
function ServiceFooter() {
    const layoutCtx = useContext(LayoutVariantContext);
    const activeBreakpoint = layoutCtx?.activeVariantId ?? 'XaNPZcQ3_';
    return createElement(
        PropertyOverrides,
        {
            breakpoint: activeBreakpoint,
            overrides: {
                Noo2MncX7: { variant: 'Tablet / Dark' },
                WJ11zoEze: { variant: 'Phone / Dark' },
                xKCxEkI0_: { variant: 'Small Desktop / Dark' },
            },
        },
        createElement(FooterInner, { variant: 'Desktop / Dark' })
    );
}

/**
 * Wraps the native DarkPageTemplate (keeping its exact Loader, SmoothScroll, and TopNav)
 * while swapping the bottom footer for ServiceFooter and sanitizing the mobile menu drawer footer.
 */
function ServiceTemplateWrapper({ children, style }) {
    const wrapRef = useRef(null);

    useLayoutEffect(() => {
        const root = document.getElementById('main') || document.body;
        if (!root || typeof MutationObserver === 'undefined') return;
        const legacyPattern = new RegExp('\\u0050awe\\u0142|\\u0047dynia', 'i');
        const sanitizeDrawer = () => {
            const drawerFooter = root.querySelector('.framer-1hidt7v');
            if (!drawerFooter) return;
            const infoBox = drawerFooter.querySelector('.framer-68kzoc p');
            if (infoBox && legacyPattern.test(infoBox.textContent || '')) {
                infoBox.textContent = 'Asccentify Studio';
            }
            const contactLink = drawerFooter.querySelector('a[href^="mailto:"], a[href^="https://mail.google.com/mail/"]');
            if (contactLink) {
                contactLink.setAttribute('href', '/contact');
                contactLink.removeAttribute('target');
                contactLink.textContent = 'talk to an expert';
            }
        };
        sanitizeDrawer();
        const obs = new MutationObserver(sanitizeDrawer);
        obs.observe(root, { childList: true, subtree: true });
        return () => obs.disconnect();
    }, []);

    return createElement(
        DarkPageTemplate,
        {
            key: 'DarkPageTemplate',
            style,
            wiP22sE4h: false,
            rpvwXh_3d: 'dp2RpRHpE',
            Mb3SxIlAS: { href: { webPageId: 'ServicePage' } },
        },
        createElement(
            ReactFragment,
            null,
            children,
            createElement(
                'div',
                { className: 'framer-1t68ej8', 'data-framer-name': 'Footer Wrapper', ref: wrapRef },
                createElement(
                    'div',
                    { className: 'framer-sq79ua-container' },
                    createElement(ServiceFooter)
                )
            )
        )
    );
}

const ROUTES = {
    ServicePage: {
        elements: {},
        page: lazy(() => import('/service/service-page.mjs')),
        path: '/service',
    },
    augiA20Il: {
        elements: {},
        page: lazy(() => import('/assets/FhEJM8_NAvOEwYjorE_WCSaPKKsC_PPsyHVl4-qUbSY.l6Szeoye.mjs')),
        path: '/',
    },
    M6ThHtvW3: {
        elements: {},
        page: lazy(() => import('/assets/NdzsgAvBUwSZ3j6tnvI_dBBOc4WAnBSBBymf4IOLvYM.L3nOUSfV.mjs')),
        path: '/about',
    },
    aJx3ezR1_: {
        elements: {},
        page: lazy(() => import('/assets/2F4oXczqxIpnLLtggTOzm4eXGJZeL0rqrizrz51Eujw.ijhIDWnG.mjs')),
        path: '/work',
    },
    Rgdzf7FfP: {
        elements: {},
        page: lazy(() => import('/assets/-vWNqOeIEZmVUMfpyVTglVh9WQoApkMgfbQ-2W2UiGg.eZFur9VJ.mjs')),
        path: '/contact',
    },
    rZZSVyugo: {
        elements: {},
        page: lazy(() => import('/assets/vxpFIS95sPaK0MxNkbbih73J2gAS_aeG_MObcqwfp3c.BfVblACe.mjs')),
        path: '/pp',
    },
    AwnBnmkFW: {
        elements: {},
        page: lazy(() => import('/assets/aQ3957ctqL6fC-vF4mS0md4dL_ClAC5keayC_XDtBpY.CAI7k34z.mjs')),
        path: '/work/bsr',
    },
    LFC_jLKY5: {
        elements: {},
        page: lazy(() => import('/assets/m4gYARIsvIGclXKj7HNQh06LUKLbwtqi0NAZLq9digo.O0H5unhW.mjs')),
        path: '/work/ewm',
    },
    Z3r2QW1Ja: {
        elements: {},
        page: lazy(() => import('/assets/4WG7lyhCNFWU72iyRWPw0JYcdHH1JshhSbbpacIPybQ.ypTRZz01.mjs')),
        path: '/work/gorilla',
    },
    uUA4dccbD: {
        elements: {},
        page: lazy(() => import('/assets/ra9zuOhHCBVl_MT9_neYGJRgKPN1tIfKIoZhphlFyns.CHHV79rP.mjs')),
        path: '/work/index',
    },
    nFElfa83B: {
        elements: {},
        page: lazy(() => import('/assets/TW44NRoRcbZn_8_XalQwCNyRtKnNR8ugJruYxiNx7GI.CAOxkima.mjs')),
        path: '/work/kadenco',
    },
};

function ServiceLayoutTemplate({ webPageId, children, style }) {
    if (webPageId === 'ServicePage') {
        return createElement(ServiceTemplateWrapper, { style }, children(true));
    }
    if (['Rgdzf7FfP', 'M6ThHtvW3', 'aJx3ezR1_', 'rZZSVyugo'].includes(webPageId)) {
        return createElement(
            DarkPageTemplate,
            {
                key: 'DarkPageTemplate',
                style,
                wiP22sE4h: true,
                rpvwXh_3d: 'dp2RpRHpE',
                Mb3SxIlAS: { href: { webPageId } },
            },
            children(true)
        );
    }
    if (['AwnBnmkFW', 'LFC_jLKY5', 'Z3r2QW1Ja', 'uUA4dccbD', 'nFElfa83B'].includes(webPageId)) {
        return createElement(
            WhitePageTemplate,
            {
                key: 'WhitePageTemplate',
                style,
                lx5NEkaGo: 'H0Z33fZSm',
                IuC3j4EC9: { href: { webPageId } },
            },
            children(true)
        );
    }
    return children(false);
}

const LOCALES = [{ code: 'en', id: 'default', name: 'English', slug: '', textDirection: 'ltr' }];
const SITE_ID = '62b8c3e2385219c41a02b9b84b58c8449e98ce4ab7359b669c88f4d8772b281c';

const GLOBAL_PAGE_TRANSITIONS = {
    global: {
        enter: {
            mask: { angle: 270, type: 'wipe', width: '100%' },
            opacity: 1,
            rotate: 0,
            rotate3d: false,
            rotateX: 0,
            rotateY: 0,
            scale: 1.2,
            transition: { damping: 30, delay: 0.2, duration: 1, ease: [0.25, 0, 0, 1], mass: 1, stiffness: 400, type: 'tween' },
            x: '0px',
            y: '5%',
        },
        exit: {
            mask: { angle: 270, type: 'wipe', width: '100%' },
            opacity: 0,
            rotate: 0,
            rotate3d: false,
            rotateX: 0,
            rotateY: 0,
            scale: 1.1,
            transition: { damping: 30, delay: 0, duration: 1, ease: [0.5, 0, 0, 1], mass: 1, stiffness: 400, type: 'tween' },
            x: '0px',
            y: '0%',
        },
    },
    routes: {},
};

async function boot() {
    const mainEl = document.getElementById('main');
    if (!mainEl) return;

    window.__framer_importFromPackage = (pkg, comp) => () =>
        createElement(FramerErrorBoundary, { error: `Package component not supported: "${comp}" in "${pkg}"` });
    window.__framer_events = window.__framer_events || [];
    preloadLazyModules();

    setRuntimeConfig({
        checkServerSideRouter: true,
        disableCustomCode: false,
        disableHoverOnMobile: false,
        editorBarDisableFrameAncestorsSecurity: false,
        motionDivToDiv: false,
        scrollRestoration: true,
        synchronousNavigationOnDesktop: false,
        yieldOnTap: false,
    });
    setFramerSiteId(SITE_ID);

    const hasHydrate = 'framerHydrateV2' in mainEl.dataset;
    let routeId = 'ServicePage';
    let localeId = 'default';
    let breakpoints;

    if (hasHydrate) {
        const hydrateMeta = JSON.parse(mainEl.dataset.framerHydrateV2);
        routeId = setABRoutes(ROUTES, hydrateMeta.routeId || 'ServicePage');
        localeId = hydrateMeta.localeId || 'default';
        breakpoints = hydrateMeta.breakpoints;
    } else {
        setABRoutes(ROUTES, undefined);
        const inferred = inferRouteFromPath(ROUTES, decodeURIComponent(location.pathname), true, LOCALES);
        routeId = inferred?.routeId || 'ServicePage';
        localeId = inferred?.localeId || 'default';
    }

    const preloadPromise = ROUTES[routeId]?.page.preload();

    const routerTree = createElement(FramerPageRouter, {
        isWebsite: true,
        environment: 'site',
        routeId,
        pathVariables: {},
        canonicalPathVariables: {},
        routes: ROUTES,
        collectionUtils: {},
        serverDatabaseClient: undefined,
        framerSiteId: SITE_ID,
        notFoundPage: lazy(() => import('/service/service-page.mjs')),
        isReducedMotion: true,
        localeId,
        locales: LOCALES,
        preserveQueryParams: undefined,
        siteCanonicalURL: window.location.origin,
        adaptLayoutToTextDirection: false,
        LayoutTemplate: ServiceLayoutTemplate,
        loadSnippetsModule: new LazyModule(() => Promise.resolve({})),
    });

    const errTree = createElement(FramerErrorBoundary, null, routerTree);
    const appTree = createElement(MotionConfig, { value: GLOBAL_PAGE_TRANSITIONS }, errTree);

    await preloadPromise;

    if (hasHydrate) {
        startTransition(() => {
            perfMeasure('framer-rewrite-breakpoints', () => {
                rewriteBreakpoints(breakpoints);
                window.__framer_onRewriteBreakpoints?.(breakpoints);
            });
            markRenderComplete();
            initFramerEventHandling();
            hydrateRoot(mainEl, appTree, {
                onRecoverableError: (err) => console.warn('Service hydration recoverable warning:', err),
            });
        });
    } else {
        await preloadCombinedCSS();
        createRoot(mainEl, {
            onRecoverableError: (err) => console.warn('Service root recoverable warning:', err),
        }).render(appTree);
    }
}

boot();
