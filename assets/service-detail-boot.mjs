/**
 * Shared Framer bootstrapper for dedicated service pages:
 * /creative-posting, /website-development, /app-development, /product-design.
 */
import { StudioFooter } from "/assets/studio-footer.mjs";
import {
  C as initReactRuntime,
  F as initBrowserEnv,
  N as ReactFragment,
  T as useLayoutEffect,
  d as createElement,
  n as initReactDomClient,
  r as createRoot,
  s as initJsxRuntime,
  y as useRef,
} from "/assets/react.B4lOa1lM.mjs";
import { t as initMotion } from "/assets/motion.BuOgONYX.mjs";
import {
  B as inferRouteFromPath,
  H as initFramer,
  J as setABRoutes,
  K as markRenderComplete,
  Q as setFramerSiteId,
  U as lazy,
  V as preloadLazyModules,
  _t as withFX,
  f as LazyModule,
  h as FramerPageRouter,
  m as MotionConfig,
  tt as initFramerEventHandling,
  u as FramerErrorBoundary,
} from "/assets/framer.Cma68-54.mjs";
import {
  D as initTopNav,
  Q as initSmoothScroll,
  a as initLoaderConstants,
  c as initFooter,
  d as initLoader,
  i as initWhitePageTemplate,
  n as initDarkPageTemplate,
  r as WhitePageTemplate,
  t as DarkPageTemplate,
} from "/assets/toplevel-deps.BmJmBuJt.mjs";

initBrowserEnv();
initFramer();
initReactRuntime();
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

function ServiceFooter() {
  return createElement(StudioFooter, { isLight: false });
}

function ServiceDetailWrapper({ children, style, webPageId }) {
  const wrapRef = useRef(null);

  useLayoutEffect(() => {
    const root = document.getElementById("main") || document.body;
    if (!root || typeof MutationObserver === "undefined") return;
    const legacyPattern = new RegExp("\\u0050awe\\u0142|\\u0047dynia", "i");
    const sanitizeDrawer = () => {
      const drawerFooter = root.querySelector(".framer-1hidt7v");
      if (!drawerFooter) return;
      const infoBox = drawerFooter.querySelector(".framer-68kzoc p");
      if (infoBox && legacyPattern.test(infoBox.textContent || "")) {
        infoBox.textContent = "Asccentify Studio";
      }
      const contactLink = drawerFooter.querySelector('a[href^="mailto:"], a[href^="https://mail.google.com/mail/"]');
      if (contactLink) {
        contactLink.setAttribute("href", "/contact");
        contactLink.removeAttribute("target");
        contactLink.textContent = "talk to an expert";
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
      key: "DarkPageTemplate",
      style,
      wiP22sE4h: false,
      rpvwXh_3d: "dp2RpRHpE",
      Mb3SxIlAS: { href: { webPageId } },
    },
    createElement(
      ReactFragment,
      null,
      children,
      createElement(
        "div",
        { className: "framer-1t68ej8", "data-framer-name": "Footer Wrapper", ref: wrapRef },
        createElement("div", { className: "framer-sq79ua-container" }, createElement(ServiceFooter))
      )
    )
  );
}

const ROUTES = {
  creativePosting: {
    elements: {},
    page: lazy(() => import("/assets/service-detail-page.mjs")),
    path: "/creative-posting",
  },
  websiteDevelopment: {
    elements: {},
    page: lazy(() => import("/assets/service-detail-page.mjs")),
    path: "/website-development",
  },
  appDevelopment: {
    elements: {},
    page: lazy(() => import("/assets/service-detail-page.mjs")),
    path: "/app-development",
  },
  productDesign: {
    elements: {},
    page: lazy(() => import("/assets/service-detail-page.mjs")),
    path: "/product-design",
  },
  augiA20Il: {
    elements: {},
    page: lazy(() => import("/assets/FhEJM8_NAvOEwYjorE_WCSaPKKsC_PPsyHVl4-qUbSY.l6Szeoye.mjs")),
    path: "/",
  },
  M6ThHtvW3: {
    elements: {},
    page: lazy(() => import("/assets/NdzsgAvBUwSZ3j6tnvI_dBBOc4WAnBSBBymf4IOLvYM.L3nOUSfV.mjs")),
    path: "/about",
  },
  aJx3ezR1_: {
    elements: {},
    page: lazy(() => import("/assets/2F4oXczqxIpnLLtggTOzm4eXGJZeL0rqrizrz51Eujw.ijhIDWnG.mjs")),
    path: "/work",
  },
  Rgdzf7FfP: {
    elements: {},
    page: lazy(() => import("/assets/-vWNqOeIEZmVUMfpyVTglVh9WQoApkMgfbQ-2W2UiGg.eZFur9VJ.mjs")),
    path: "/contact",
  },
  rZZSVyugo: {
    elements: {},
    page: lazy(() => import("/assets/vxpFIS95sPaK0MxNkbbih73J2gAS_aeG_MObcqwfp3c.BfVblACe.mjs")),
    path: "/pp",
  },
  AwnBnmkFW: {
    elements: {},
    page: lazy(() => import("/assets/aQ3957ctqL6fC-vF4mS0md4dL_ClAC5keayC_XDtBpY.CAI7k34z.mjs")),
    path: "/work/bsr",
  },
  LFC_jLKY5: {
    elements: {},
    page: lazy(() => import("/assets/m4gYARIsvIGclXKj7HNQh06LUKLbwtqi0NAZLq9digo.O0H5unhW.mjs")),
    path: "/work/ewm",
  },
  Z3r2QW1Ja: {
    elements: {},
    page: lazy(() => import("/assets/4WG7lyhCNFWU72iyRWPw0JYcdHH1JshhSbbpacIPybQ.ypTRZz01.mjs")),
    path: "/work/gorilla",
  },
  uUA4dccbD: {
    elements: {},
    page: lazy(() => import("/assets/ra9zuOhHCBVl_MT9_neYGJRgKPN1tIfKIoZhphlFyns.CHHV79rP.mjs")),
    path: "/work/index",
  },
  nFElfa83B: {
    elements: {},
    page: lazy(() => import("/assets/TW44NRoRcbZn_8_XalQwCNyRtKnNR8ugJruYxiNx7GI.CAOxkima.mjs")),
    path: "/work/kadenco",
  },
};

function DetailLayoutTemplate({ webPageId, children, style }) {
  if (["creativePosting", "websiteDevelopment", "appDevelopment", "productDesign"].includes(webPageId)) {
    return createElement(ServiceDetailWrapper, { style, webPageId }, children(true));
  }
  if (["Rgdzf7FfP", "M6ThHtvW3", "aJx3ezR1_", "rZZSVyugo"].includes(webPageId)) {
    return createElement(
      DarkPageTemplate,
      {
        key: "DarkPageTemplate",
        style,
        wiP22sE4h: true,
        rpvwXh_3d: "dp2RpRHpE",
        Mb3SxIlAS: { href: { webPageId } },
      },
      children(true)
    );
  }
  if (["AwnBnmkFW", "LFC_jLKY5", "Z3r2QW1Ja", "uUA4dccbD", "nFElfa83B"].includes(webPageId)) {
    return createElement(
      WhitePageTemplate,
      {
        key: "WhitePageTemplate",
        style,
        lx5NEkaGo: "H0Z33fZSm",
        IuC3j4EC9: { href: { webPageId } },
      },
      children(true)
    );
  }
  return children(false);
}

const LOCALES = [{ code: "en", id: "default", name: "English", slug: "", textDirection: "ltr" }];
const SITE_ID = "62b8c3e2385219c41a02b9b84b58c8449e98ce4ab7359b669c88f4d8772b281c";

async function boot() {
  const mainEl = document.getElementById("main");
  if (!mainEl) return;

  window.__framer_importFromPackage = (pkg, comp) => () =>
    createElement(FramerErrorBoundary, { error: `Package component not supported: "${comp}" in "${pkg}"` });
  window.__framer_events = window.__framer_events || [];
  preloadLazyModules();
  setFramerSiteId(SITE_ID);
  setABRoutes(ROUTES, undefined);

  const inferred = inferRouteFromPath(ROUTES, decodeURIComponent(location.pathname), true, LOCALES);
  const routeId = inferred?.routeId || mainEl.dataset.ascRouteId || "creativePosting";
  const localeId = inferred?.localeId || "default";

  await ROUTES[routeId]?.page.preload();
  markRenderComplete();
  initFramerEventHandling();

  const routerTree = createElement(FramerPageRouter, {
    isWebsite: true,
    environment: "site",
    routeId,
    pathVariables: {},
    canonicalPathVariables: {},
    routes: ROUTES,
    collectionUtils: {},
    serverDatabaseClient: undefined,
    framerSiteId: SITE_ID,
    notFoundPage: lazy(() => import("/assets/service-detail-page.mjs")),
    isReducedMotion: false,
    localeId,
    locales: LOCALES,
    preserveQueryParams: undefined,
    siteCanonicalURL: window.location.origin,
    adaptLayoutToTextDirection: false,
    LayoutTemplate: DetailLayoutTemplate,
    loadSnippetsModule: new LazyModule(() => Promise.resolve({})),
  });

  const errTree = createElement(FramerErrorBoundary, null, routerTree);
  const appTree = createElement(MotionConfig, { transition: { type: "tween", duration: 0.35 } }, errTree);

  createRoot(mainEl, {
    onRecoverableError: (err) => console.warn("Service detail recoverable warning:", err),
  }).render(appTree);
}

boot();
