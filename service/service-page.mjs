/**
 * /service page component.
 * Reuses the exact Framer runtime, typography presets, scroll reveals,
 * 3D perspective card tilt-in, and button hover transitions from /about and /.
 */
import {
    A as useMemo,
    C as initReactRuntime,
    N as ReactFragment,
    S as useInsertionEffect,
    T as useLayoutEffect,
    k as useContext,
    l as jsxs,
    o as jsx,
    p as forwardRef,
    s as initJsxRuntime,
    y as useRef,
} from '/assets/react.B4lOa1lM.mjs';

import {
    T as motion,
    i as LayoutGroup,
    o as MotionConfigContext,
    t as initMotion,
} from '/assets/motion.BuOgONYX.mjs';

import {
    E as cx,
    H as initFramer,
    _t as withFX,
    at as useCustomCursors,
    ct as useIsOnFramerCanvas,
    ft as useRouter,
    g as PropertyOverrides,
    ht as withCSS,
    it as useCurrentRoute,
    l as LayoutVariantContext,
    lt as useLocaleInfo,
    n as SmartComponentScopedContainer,
    ot as useVariantState,
    t as ComponentViewportProvider,
    v as ResolveLinks,
    y as RichText,
} from '/assets/framer.Cma68-54.mjs';

import {
    H as withMobileHero,
    O as FramerButton,
    R as classW48R1,
    V as initHeadlineFonts,
    W as initMobileMenu,
    X as initTextFonts,
    f as classTMFtv,
    h as initMonoFonts,
    k as initButton,
    p as presetMonoLabel,
    q as classQbbfG,
    z as presetX3mnon,
} from '/assets/toplevel-deps.BmJmBuJt.mjs';

import { i as initSharedLib, t as classYFqzy } from '/assets/shared-lib.BAnqTox5.mjs';
import { i as initMiBck, t as class0vZaC } from '/assets/miBck1256.CILtwL_b.mjs';
import { i as initN8u8, t as classBVll2 } from '/assets/n8u8pcbE5.C7p6gIss.mjs';
import { i as initUlbK, t as classQaKLZ } from '/assets/ulbKUaEGM.S_jPeT_O.mjs';
import { i as initULL2, t as classNtYrS } from '/assets/ULL2LJT_i.B4x0cApc.mjs';
import { n as initZrjm, t as presetK7w } from '/assets/zrjmC_zGZ.CURiX-qN.mjs';

// Initialize Framer runtime & preset styles once
initJsxRuntime();
initFramer();
initMotion();
initReactRuntime();
initButton();
initZrjm();
initMobileMenu();
initTextFonts();
initHeadlineFonts();
initMonoFonts();
initMiBck();
initN8u8();
initUlbK();
initULL2();
initSharedLib();

const MotionRichText = withFX(RichText);
const MotionDiv = withFX(motion.div);
const MotionSmartContainer = withFX(SmartComponentScopedContainer);
const MobileHeroSection = motion.section;

const BREAKPOINTS = {
    INtWM_OkB: '(min-width: 1200px) and (max-width: 1599.98px)',
    LmpWyeUp1: '(max-width: 809.98px)',
    OwOSnQJTC: '(min-width: 1600px)',
    TKmbDezmk: '(min-width: 810px) and (max-width: 1199.98px)',
};

const VARIANT_CLASSES = {
    INtWM_OkB: 'framer-v-1juv8ra',
    LmpWyeUp1: 'framer-v-wtu5if',
    OwOSnQJTC: 'framer-v-1iz5or7',
    TKmbDezmk: 'framer-v-syxju5',
};

const HUMAN_VARIANTS = {
    'Small Desktop': 'INtWM_OkB',
    Desktop: 'OwOSnQJTC',
    Phone: 'LmpWyeUp1',
    Tablet: 'TKmbDezmk',
};

// Exact Framer animation configs copied from /about (Ndzsg...mjs) & / (FhEJM8...mjs)
const ENTER_SMALL = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.95, skewX: 0, skewY: 0, x: 0, y: 16 };
const ENTER_TEXT = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.98, skewX: 0, skewY: 0, x: 0, y: 16 };
const ENTER_LINE = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.97, skewX: 0, skewY: 0, x: 0, y: 16 };
const ENTER_BTN = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.98, skewX: 0, skewY: 0, x: 0, y: 6 };

const EASE_MAIN = [0.25, 0, 0, 1];
const T_100 = { delay: 0.1, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_200 = { delay: 0.2, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_300 = { delay: 0.3, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_400 = { delay: 0.4, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_500 = { delay: 0.5, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_600 = { delay: 0.6, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_700 = { delay: 0.7, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_800 = { delay: 0.8, duration: 1, ease: EASE_MAIN, type: 'tween' };
const T_HERO_H1 = { delay: 0.3, duration: 2, ease: EASE_MAIN, type: 'tween' };
const T_HERO_P = { delay: 0.4, duration: 2, ease: EASE_MAIN, type: 'tween' };

const SERVICES = [
    {
        num: '01',
        title: 'Creative Posting',
        desc: 'Planned social media visuals that keep your brand recognisable in every post.',
        wrapCls: 'framer-11d6a3b',
        lineCls: 'framer-1fjaot6',
        contentCls: 'framer-6balbe',
        numCls: 'framer-1gbppsw',
        titleCls: 'framer-7k4vvl',
        descCls: 'framer-unxvmi',
        numT: T_200,
        titleT: T_300,
        descT: T_300,
        numMuted: false,
    },
    {
        num: '02',
        title: 'Website Development',
        desc: 'Fast, responsive websites that explain what you do and make contact easy.',
        wrapCls: 'framer-1j54zx0',
        lineCls: 'framer-m1tgk8',
        contentCls: 'framer-alu2iq',
        numCls: 'framer-r3sz5g',
        titleCls: 'framer-ovpx8e',
        descCls: 'framer-1gco603',
        numT: T_300,
        titleT: T_400,
        descT: T_500,
        numMuted: true,
    },
    {
        num: '03',
        title: 'App Development',
        desc: 'Mobile apps with clear flows, from early screens to a working product.',
        wrapCls: 'framer-1xyn6p0',
        lineCls: 'framer-uusuxb',
        contentCls: 'framer-1y6j41y',
        numCls: 'framer-2jocwg',
        titleCls: 'framer-24gldt',
        descCls: 'framer-10gyn4k',
        numT: T_400,
        titleT: T_500,
        descT: T_600,
        numMuted: true,
    },
    {
        num: '04',
        title: 'Product Design',
        desc: 'Research, wireframes and polished interfaces shaped around your users.',
        wrapCls: 'framer-1n71yz5',
        lineCls: 'framer-dha186',
        contentCls: 'framer-b77fnn',
        numCls: 'framer-1atk2q5',
        titleCls: 'framer-14xyriv',
        descCls: 'framer-kyxs4q',
        numT: T_500,
        titleT: T_600,
        descT: T_700,
        numMuted: true,
    },
];

const STEPS = [
    { id: 'ways-1', num: '01', name: 'Discover', cls: 'framer-1spavyv', titleCls: 'framer-wq12df', tilt: false },
    { id: 'ways-2', num: '02', name: 'Design', cls: 'framer-qpm2eu', titleCls: 'framer-skbnfs', tilt: true },
    { id: 'ways-3', num: '03', name: 'Build', cls: 'framer-1i1a9sr', titleCls: 'framer-1c7ukl', tilt: true },
    { id: 'ways-4', num: '04', name: 'Launch', cls: 'framer-ways-4', titleCls: 'framer-wq12df', tilt: true },
];

const isClient = () => typeof document < 'u';

const ServicePageInner = forwardRef(function ServicePage(props, ref) {
    const localRef = useRef(null);
    const mergedRef = ref ?? localRef;
    useCurrentRoute();
    useLocaleInfo();
    useRouter();

    const { style, className, layoutId, variant, ...rest } = {
        ...props,
        variant: HUMAN_VARIANTS[props.variant] ?? props.variant ?? 'OwOSnQJTC',
    };

    const [activeBreakpoint] = useVariantState(variant, BREAKPOINTS, false);
    const isPhone = activeBreakpoint === 'LmpWyeUp1';

    const rootClasses = cx(
        'framer-0XRIV',
        classTMFtv,
        classQaKLZ,
        classNtYrS,
        classYFqzy,
        classQbbfG,
        classBVll2,
        class0vZaC,
        classW48R1,
        className
    );

    const routeCtx = useContext(LayoutVariantContext);
    const motionCtx = useContext(MotionConfigContext);
    const layoutVal = routeCtx?.isLayoutTemplate && !!motionCtx?.transition?.layout ? 'position' : undefined;

    const stepRef2 = useRef(null);
    const stepRef3 = useRef(null);
    const stepRef4 = useRef(null);
    const stepRefs = { 'ways-2': stepRef2, 'ways-3': stepRef3, 'ways-4': stepRef4 };

    useIsOnFramerCanvas();
    useCustomCursors({});

    return jsx(LayoutVariantContext.Provider, {
        value: {
            activeVariantId: activeBreakpoint,
            humanReadableVariantMap: HUMAN_VARIANTS,
            primaryVariantId: 'OwOSnQJTC',
            variantClassNames: VARIANT_CLASSES,
        },
        children: jsxs(LayoutGroup, {
            id: layoutId ?? 'ServicePage',
            children: [
                jsx(motion.div, {
                    ...rest,
                    className: cx(rootClasses, 'framer-1iz5or7', className),
                    ref: mergedRef,
                    style: { ...style },
                    children: jsxs(motion.main, {
                        className: 'framer-gamvxc',
                        'data-framer-name': 'Main',
                        layout: layoutVal,
                        children: [
                            // 1. HERO SECTION (mapped from /about Hero)
                            jsxs(MobileHeroSection, {
                                className: 'framer-1r2zmwe framer-service-hero mobile-hero',
                                'data-framer-name': 'Hero',
                                children: [
                                    jsxs('div', {
                                        className: 'framer-24t0f5 framer-service-hero-content',
                                        'data-framer-name': 'Hero Content',
                                        children: [
                                            jsx(MotionRichText, {
                                                __framer__animate: { transition: T_100 },
                                                __framer__animateOnce: true,
                                                __framer__enter: ENTER_SMALL,
                                                __framer__styleAppearEffectEnabled: true,
                                                __framer__threshold: 0,
                                                __fromCanvasComponent: true,
                                                __perspectiveFX: false,
                                                __targetOpacity: 1,
                                                className: 'framer-pi2p2q',
                                                'data-framer-name': 'Services Label',
                                                fonts: ['Inter'],
                                                verticalAlignment: 'top',
                                                withExternalLayout: true,
                                                children: jsx(ReactFragment, {
                                                    children: jsx('p', {
                                                        className: 'framer-styles-preset-1iu62qj',
                                                        'data-styles-preset': 'oP7WzfpXH',
                                                        dir: 'auto',
                                                        style: { '--framer-text-alignment': 'start' },
                                                        children: 'Services',
                                                    }),
                                                }),
                                            }),
                                            jsx(MotionRichText, {
                                                __framer__animate: { transition: T_HERO_H1 },
                                                __framer__animateOnce: true,
                                                __framer__enter: ENTER_TEXT,
                                                __framer__styleAppearEffectEnabled: true,
                                                __framer__threshold: 0,
                                                __fromCanvasComponent: true,
                                                __perspectiveFX: false,
                                                __targetOpacity: 1,
                                                className: 'framer-1uqrryc',
                                                'data-framer-name': 'Header title',
                                                fonts: ['Inter'],
                                                verticalAlignment: 'top',
                                                withExternalLayout: true,
                                                children: jsx(ReactFragment, {
                                                    children: jsx('h1', {
                                                        className: 'framer-styles-preset-kmfmac',
                                                        'data-styles-preset': 'ulbKUaEGM',
                                                        dir: 'auto',
                                                        style: { '--framer-text-alignment': 'start' },
                                                        children: 'Services built around your business.',
                                                    }),
                                                }),
                                            }),
                                            jsx(PropertyOverrides, {
                                                breakpoint: activeBreakpoint,
                                                overrides: {
                                                    LmpWyeUp1: {
                                                        children: jsx(ReactFragment, {
                                                            children: jsx('p', {
                                                                className: 'framer-styles-preset-11q6ylj',
                                                                'data-styles-preset': 'VqDNzB9hA',
                                                                dir: 'auto',
                                                                style: { '--framer-text-alignment': 'start' },
                                                                children: 'From first idea to launch, we design and build work that looks consistent and is easy to use.',
                                                            }),
                                                        }),
                                                    },
                                                },
                                                children: jsx(MotionRichText, {
                                                    __framer__animate: { transition: T_HERO_P },
                                                    __framer__animateOnce: true,
                                                    __framer__enter: ENTER_TEXT,
                                                    __framer__styleAppearEffectEnabled: true,
                                                    __framer__threshold: 0,
                                                    __fromCanvasComponent: true,
                                                    __perspectiveFX: false,
                                                    __targetOpacity: 1,
                                                    className: 'framer-1petzx4',
                                                    'data-framer-name': 'Services Intro',
                                                    fonts: ['Inter'],
                                                    verticalAlignment: 'top',
                                                    withExternalLayout: true,
                                                    children: jsx(ReactFragment, {
                                                        children: jsx('p', {
                                                            className: 'framer-styles-preset-1h4t8fd',
                                                            'data-styles-preset': 'ULL2LJT_i',
                                                            dir: 'auto',
                                                            style: { '--framer-text-alignment': 'start' },
                                                            children: 'From first idea to launch, we design and build work that looks consistent and is easy to use.',
                                                        }),
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                    jsx(MotionDiv, {
                                        __framer__animate: { transition: T_800 },
                                        __framer__animateOnce: true,
                                        __framer__enter: ENTER_LINE,
                                        __framer__styleAppearEffectEnabled: true,
                                        __framer__threshold: 0,
                                        __perspectiveFX: false,
                                        __targetOpacity: 1,
                                        className: 'framer-b050us',
                                        'data-framer-name': 'Line',
                                    }),
                                ],
                            }),

                            jsx('div', {
                                className: 'framer-hvccmb',
                                'data-framer-name': 'Section Spacer',
                                'data-nosnippet': true,
                            }),

                            // 2. SERVICES 01-04 GRID (mapped 1:1 from /about Principles 4-column grid)
                            jsx('section', {
                                className: 'framer-4h89wr framer-service-grid-section',
                                'data-framer-name': 'Services List',
                                children: jsx('div', {
                                    className: 'framer-sylmfk',
                                    'data-framer-name': 'Services Grid',
                                    children: SERVICES.map((svc) =>
                                        jsxs('div', {
                                            className: svc.wrapCls,
                                            'data-framer-name': svc.title,
                                            children: [
                                                jsx(MotionDiv, {
                                                    __framer__animate: { transition: T_100 },
                                                    __framer__animateOnce: true,
                                                    __framer__enter: ENTER_LINE,
                                                    __framer__styleAppearEffectEnabled: true,
                                                    __framer__threshold: 0,
                                                    __perspectiveFX: false,
                                                    __targetOpacity: 1,
                                                    className: svc.lineCls,
                                                    'data-framer-name': 'Line',
                                                }),
                                                jsxs('div', {
                                                    className: svc.contentCls,
                                                    'data-framer-name': 'Service Content',
                                                    children: [
                                                        jsx(MotionRichText, {
                                                            __framer__animate: { transition: svc.numT },
                                                            __framer__animateOnce: true,
                                                            __framer__enter: ENTER_SMALL,
                                                            __framer__styleAppearEffectEnabled: true,
                                                            __framer__threshold: 0,
                                                            __fromCanvasComponent: true,
                                                            __perspectiveFX: false,
                                                            __targetOpacity: 1,
                                                            className: svc.numCls,
                                                            'data-framer-name': svc.num,
                                                            fonts: ['Inter'],
                                                            verticalAlignment: 'top',
                                                            withExternalLayout: true,
                                                            children: jsx(ReactFragment, {
                                                                children: jsx('p', {
                                                                    className: 'framer-styles-preset-1iu62qj',
                                                                    'data-styles-preset': 'oP7WzfpXH',
                                                                    dir: 'auto',
                                                                    style: svc.numMuted
                                                                        ? { '--framer-text-color': 'var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe)' }
                                                                        : undefined,
                                                                    children: svc.num,
                                                                }),
                                                            }),
                                                        }),
                                                        jsx(PropertyOverrides, {
                                                            breakpoint: activeBreakpoint,
                                                            overrides: {
                                                                LmpWyeUp1: {
                                                                    children: jsx(ReactFragment, {
                                                                        children: jsx('h3', {
                                                                            className: 'framer-styles-preset-clp11f',
                                                                            'data-styles-preset': 'miBck1256',
                                                                            dir: 'auto',
                                                                            style: { '--framer-text-alignment': 'start' },
                                                                            children: svc.title,
                                                                        }),
                                                                    }),
                                                                },
                                                            },
                                                            children: jsx(MotionRichText, {
                                                                __framer__animate: { transition: svc.titleT },
                                                                __framer__animateOnce: true,
                                                                __framer__enter: ENTER_TEXT,
                                                                __framer__styleAppearEffectEnabled: true,
                                                                __framer__threshold: 0,
                                                                __fromCanvasComponent: true,
                                                                __perspectiveFX: false,
                                                                __targetOpacity: 1,
                                                                className: svc.titleCls,
                                                                'data-framer-name': svc.title,
                                                                fonts: ['Inter'],
                                                                verticalAlignment: 'top',
                                                                withExternalLayout: true,
                                                                children: jsx(ReactFragment, {
                                                                    children: jsx('h3', {
                                                                        className: 'framer-styles-preset-1umj2fe',
                                                                        'data-styles-preset': 'n8u8pcbE5',
                                                                        dir: 'auto',
                                                                        style: { '--framer-text-alignment': 'start' },
                                                                        children: svc.title,
                                                                    }),
                                                                }),
                                                            }),
                                                        }),
                                                        jsx(MotionRichText, {
                                                            __framer__animate: { transition: svc.descT },
                                                            __framer__animateOnce: true,
                                                            __framer__enter: ENTER_TEXT,
                                                            __framer__styleAppearEffectEnabled: true,
                                                            __framer__threshold: 0,
                                                            __fromCanvasComponent: true,
                                                            __perspectiveFX: false,
                                                            __targetOpacity: 1,
                                                            className: svc.descCls,
                                                            'data-framer-name': 'Description',
                                                            fonts: ['Inter'],
                                                            verticalAlignment: 'top',
                                                            withExternalLayout: true,
                                                            children: jsx(ReactFragment, {
                                                                children: jsx('p', {
                                                                    className: 'framer-styles-preset-11q6ylj',
                                                                    'data-styles-preset': 'VqDNzB9hA',
                                                                    dir: 'auto',
                                                                    children: svc.desc,
                                                                }),
                                                            }),
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }, svc.num)
                                    ),
                                }),
                            }),

                            jsx('div', {
                                className: 'framer-bum973',
                                'data-framer-name': 'Section Spacer',
                                'data-nosnippet': true,
                            }),

                            // 3. HOW I WORK (mapped from /about Collaboration sticky left + 3D perspective tilt-in cards)
                            jsxs('section', {
                                className: 'framer-1j3d8yc framer-service-process',
                                'data-framer-name': 'How I work',
                                children: [
                                    jsx('div', {
                                        className: 'framer-osbhvp',
                                        'data-framer-name': 'How I work Intro',
                                        children: jsxs('div', {
                                            className: 'framer-199zpvl',
                                            'data-framer-name': 'Introduction',
                                            children: [
                                                jsx(MotionRichText, {
                                                    __framer__animate: { transition: T_100 },
                                                    __framer__animateOnce: true,
                                                    __framer__enter: ENTER_SMALL,
                                                    __framer__styleAppearEffectEnabled: true,
                                                    __framer__threshold: 0,
                                                    __fromCanvasComponent: true,
                                                    __perspectiveFX: false,
                                                    __targetOpacity: 1,
                                                    className: 'framer-mazlah',
                                                    'data-framer-name': 'Process Label',
                                                    fonts: ['Inter'],
                                                    verticalAlignment: 'top',
                                                    withExternalLayout: true,
                                                    children: jsx(ReactFragment, {
                                                        children: jsx('p', {
                                                            className: 'framer-styles-preset-1iu62qj',
                                                            'data-styles-preset': 'oP7WzfpXH',
                                                            dir: 'auto',
                                                            children: 'Process',
                                                        }),
                                                    }),
                                                }),
                                                jsx(MotionRichText, {
                                                    __framer__animate: { transition: T_200 },
                                                    __framer__animateOnce: true,
                                                    __framer__enter: ENTER_TEXT,
                                                    __framer__styleAppearEffectEnabled: true,
                                                    __framer__threshold: 0,
                                                    __fromCanvasComponent: true,
                                                    __perspectiveFX: false,
                                                    __targetOpacity: 1,
                                                    className: 'framer-1xxeidm',
                                                    'data-framer-name': 'How I work',
                                                    fonts: ['Inter'],
                                                    verticalAlignment: 'top',
                                                    withExternalLayout: true,
                                                    children: jsx(ReactFragment, {
                                                        children: jsx('h2', {
                                                            className: 'framer-styles-preset-x3mnon',
                                                            'data-styles-preset': 'K7wIEQVrD',
                                                            dir: 'auto',
                                                            style: { '--framer-text-alignment': 'start' },
                                                            children: 'How we work',
                                                        }),
                                                    }),
                                                }),
                                            ],
                                        }),
                                    }),
                                    jsx('div', {
                                        className: 'framer-izga48',
                                        'data-framer-name': 'Process Steps',
                                        children: STEPS.map((step) => {
                                            const inner = jsxs(ReactFragment, {
                                                children: [
                                                    jsx(RichText, {
                                                        __fromCanvasComponent: true,
                                                        className: 'framer-1gbppsw',
                                                        'data-framer-name': step.num,
                                                        fonts: ['Inter'],
                                                        verticalAlignment: 'top',
                                                        withExternalLayout: true,
                                                        children: jsx(ReactFragment, {
                                                            children: jsx('p', {
                                                                className: 'framer-styles-preset-1iu62qj',
                                                                'data-styles-preset': 'oP7WzfpXH',
                                                                dir: 'auto',
                                                                style: { '--framer-text-color': 'var(--token-fe4a4709-d130-45cb-b56c-f30ed01b9abe)' },
                                                                children: step.num,
                                                            }),
                                                        }),
                                                    }),
                                                    jsx(PropertyOverrides, {
                                                        breakpoint: activeBreakpoint,
                                                        overrides: {
                                                            LmpWyeUp1: {
                                                                children: jsx(ReactFragment, {
                                                                    children: jsx('h3', {
                                                                        className: 'framer-styles-preset-clp11f',
                                                                        'data-styles-preset': 'miBck1256',
                                                                        dir: 'auto',
                                                                        style: { '--framer-text-alignment': 'start' },
                                                                        children: step.name,
                                                                    }),
                                                                }),
                                                            },
                                                        },
                                                        children: jsx(RichText, {
                                                            __fromCanvasComponent: true,
                                                            className: step.titleCls,
                                                            'data-framer-name': step.name,
                                                            fonts: ['Inter'],
                                                            verticalAlignment: 'top',
                                                            withExternalLayout: true,
                                                            children: jsx(ReactFragment, {
                                                                children: jsx('h3', {
                                                                    className: 'framer-styles-preset-1umj2fe',
                                                                    'data-styles-preset': 'n8u8pcbE5',
                                                                    dir: 'auto',
                                                                    style: { '--framer-text-alignment': 'start' },
                                                                    children: step.name,
                                                                }),
                                                            }),
                                                        }),
                                                    }),
                                                ],
                                            });

                                            if (!step.tilt) {
                                                return jsx('div', {
                                                    className: step.cls,
                                                    'data-framer-name': step.name,
                                                    id: step.id,
                                                    children: inner,
                                                }, step.id);
                                            }

                                            const targetRef = stepRefs[step.id];
                                            return jsx(MotionDiv, {
                                                __framer__styleTransformEffectEnabled: true,
                                                __framer__transformTargets: [
                                                    { target: { opacity: 0.3, rotate: 0, rotateX: -55, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } },
                                                    { ref: targetRef, target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } },
                                                ],
                                                __framer__transformTrigger: 'onScrollTarget',
                                                __framer__transformViewportThreshold: 1,
                                                __perspectiveFX: false,
                                                __targetOpacity: 1,
                                                className: step.cls,
                                                'data-framer-name': step.name,
                                                id: step.id,
                                                ref: targetRef,
                                                style: { originY: 0, transformPerspective: 1000 },
                                                children: inner,
                                            }, step.id);
                                        }),
                                    }),
                                ],
                            }),

                            jsx('div', {
                                className: 'framer-fewioi framer-service-spacer-mid',
                                'data-framer-name': 'Section Spacer',
                                'data-nosnippet': true,
                            }),

                            // 4. CLOSING CTA (mapped from / Closing CTA + Button Light -> /contact)
                            jsxs('section', {
                                className: 'framer-service-cta',
                                'data-framer-name': 'Closing CTA',
                                children: [
                                    jsx(MotionRichText, {
                                        __framer__animate: { transition: T_100 },
                                        __framer__animateOnce: true,
                                        __framer__enter: ENTER_TEXT,
                                        __framer__styleAppearEffectEnabled: true,
                                        __framer__threshold: 0,
                                        __fromCanvasComponent: true,
                                        __perspectiveFX: false,
                                        __targetOpacity: 1,
                                        className: 'framer-service-cta-heading',
                                        'data-framer-name': 'Closing heading',
                                        fonts: ['Inter'],
                                        verticalAlignment: 'top',
                                        withExternalLayout: true,
                                        children: jsx(ReactFragment, {
                                            children: jsx('h2', {
                                                className: 'framer-styles-preset-kmfmac',
                                                'data-styles-preset': 'ulbKUaEGM',
                                                dir: 'auto',
                                                style: { '--framer-text-alignment': 'start' },
                                                children: 'Have a project in mind?',
                                            }),
                                        }),
                                    }),
                                    jsx(MotionDiv, {
                                        __framer__animate: { transition: T_200 },
                                        __framer__animateOnce: true,
                                        __framer__enter: ENTER_LINE,
                                        __framer__styleAppearEffectEnabled: true,
                                        __framer__threshold: 0,
                                        __perspectiveFX: false,
                                        __targetOpacity: 1,
                                        className: 'framer-service-cta-line',
                                        'data-framer-name': 'Line',
                                    }),
                                    jsxs('div', {
                                        className: 'framer-service-cta-row',
                                        children: [
                                            jsx(MotionRichText, {
                                                __framer__animate: { transition: T_200 },
                                                __framer__animateOnce: true,
                                                __framer__enter: ENTER_TEXT,
                                                __framer__styleAppearEffectEnabled: true,
                                                __framer__threshold: 0,
                                                __fromCanvasComponent: true,
                                                __perspectiveFX: false,
                                                __targetOpacity: 1,
                                                className: 'framer-service-cta-text',
                                                'data-framer-name': 'Closing text',
                                                fonts: ['Inter'],
                                                verticalAlignment: 'top',
                                                withExternalLayout: true,
                                                children: jsx(ReactFragment, {
                                                    children: jsx('p', {
                                                        className: 'framer-styles-preset-11q6ylj',
                                                        'data-styles-preset': 'VqDNzB9hA',
                                                        dir: 'auto',
                                                        children: "Tell us what you need and we'll plan the next step.",
                                                    }),
                                                }),
                                            }),
                                            jsx('div', {
                                                className: 'framer-service-cta-spacer hidden-syxju5 hidden-wtu5if',
                                                'data-framer-name': 'Spacer',
                                            }),
                                            jsx('div', {
                                                className: 'framer-service-cta-btn-wrap',
                                                children: jsx(ResolveLinks, {
                                                    links: [
                                                        { href: { webPageId: 'Rgdzf7FfP' }, implicitPathVariables: undefined },
                                                        { href: { webPageId: 'Rgdzf7FfP' }, implicitPathVariables: undefined },
                                                    ],
                                                    children: (resolved) =>
                                                        jsx(ComponentViewportProvider, {
                                                            height: 50,
                                                            children: jsx(MotionSmartContainer, {
                                                                __framer__animate: { transition: T_300 },
                                                                __framer__animateOnce: true,
                                                                __framer__enter: ENTER_BTN,
                                                                __framer__styleAppearEffectEnabled: true,
                                                                __framer__threshold: 0,
                                                                __perspectiveFX: false,
                                                                __targetOpacity: 1,
                                                                className: 'framer-56l0pe-container',
                                                                'data-framer-name': 'talk to an expert',
                                                                nodeId: 'serviceStartProjectBtn',
                                                                rendersWithMotion: true,
                                                                scopeId: 'ServicePage',
                                                                children: jsx(PropertyOverrides, {
                                                                    breakpoint: activeBreakpoint,
                                                                    overrides: { LmpWyeUp1: { variant: 'fjPlF9Dtu' } },
                                                                    children: jsx(FramerButton, {
                                                                        height: '100%',
                                                                        id: 'serviceStartProjectBtn',
                                                                        layoutId: 'serviceStartProjectBtn',
                                                                        mswnx7iBP: resolved?.[0] ?? '/contact',
                                                                        name: 'talk to an expert',
                                                                        QKfvyjVTK: 'talk to an expert',
                                                                        variant: 'GQ0wmsA9B',
                                                                        width: '100%',
                                                                    }),
                                                                }),
                                                            }),
                                                        }),
                                                }),
                                            }),
                                        ],
                                    }),
                                    jsx(MotionDiv, {
                                        __framer__animate: { transition: T_300 },
                                        __framer__animateOnce: true,
                                        __framer__enter: ENTER_LINE,
                                        __framer__styleAppearEffectEnabled: true,
                                        __framer__threshold: 0,
                                        __perspectiveFX: false,
                                        __targetOpacity: 1,
                                        className: 'framer-service-cta-line',
                                        'data-framer-name': 'Line',
                                    }),
                                ],
                            }),

                            jsx('div', {
                                className: 'framer-q777hw',
                                'data-framer-name': 'Section Spacer',
                                'data-nosnippet': true,
                            }),
                        ],
                    }),
                }),
                jsx('div', { id: 'overlay' }),
            ],
        }),
    });
});

export const ServicePage = withCSS(ServicePageInner, [], 'framer-0XRIV');
ServicePage.displayName = 'Services';
export default ServicePage;
