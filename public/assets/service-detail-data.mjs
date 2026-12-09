// Bespoke structured copy & interactive studio configuration for each dedicated service page.
export const SERVICE_PAGES = {
  "creative-posting": {
    slug: "creative-posting",
    path: "/creative-posting",
    num: "01",
    title: "Creative Posting",
    tagline: "Planned social media visuals that keep your brand recognisable in every post.",
    kicker: "01 · CREATIVE POSTING",
    heroLead: "Consistent campaign visuals, carousels, and launch creative built from one sharp visual system—never generic templates.",
    ctaService: "creative",
    tags: ["Visual Systems", "Launch Assets", "Carousels & Reels"],
    turnaround: "First creative drop in 48h",
    deliverables: [
      {
        num: "01",
        title: "Campaign Art Direction",
        desc: "A cohesive visual language—typography, grid rules, and framing—engineered so every post is unmistakably yours.",
      },
      {
        num: "02",
        title: "Scroll-Stopping Carousels",
        desc: "Narrative-driven educational and product breakdown slides structured for high save and share rates.",
      },
      {
        num: "03",
        title: "Launch & Announcement Kits",
        desc: "Coordinated visuals for feature drops, hiring milestones, funding news, and partner announcements.",
      },
      {
        num: "04",
        title: "Repeatable Monthly Cadence",
        desc: "Predictable creative batches delivered ready-to-publish with Figma source files and multi-format exports.",
      },
    ],
    process: [
      { step: "01", title: "Brand & Voice Audit", desc: "We review existing visuals, competitors, and positioning to lock typography, palette, and layout pillars." },
      { step: "02", title: "Modular Visual System", desc: "We build reusable master layouts for stories, carousels, and announcement cards." },
      { step: "03", title: "Weekly Creative Sprints", desc: "Planned drops arrive in batches with async Loom context and quick polish cycles." },
      { step: "04", title: "Optimize & Scale", desc: "We double down on high-performing formats and visual angles every cycle." },
    ],
  },
  "website-development": {
    slug: "website-development",
    path: "/website-development",
    num: "02",
    title: "Website Development",
    tagline: "Fast, responsive websites that explain what you do and make contact easy.",
    kicker: "02 · WEBSITE DEVELOPMENT",
    heroLead: "Editorial marketing sites and high-converting SaaS landing pages crafted with precision typography, silky motion, and 99+ speed.",
    ctaService: "website",
    tags: ["Next.js & Framer", "Motion Craft", "Conversion Copy"],
    turnaround: "Live launch in ~2 weeks",
    deliverables: [
      {
        num: "01",
        title: "Clear Conversion Hierarchy",
        desc: "Above-the-fold positioning, structured proof, and friction-free CTAs that turn visitors into discovery calls.",
      },
      {
        num: "02",
        title: "Bespoke UI & Micro-Physics",
        desc: "Custom interactions, crisp scroll reveals, and hardware-accelerated motion tailored to your brand.",
      },
      {
        num: "03",
        title: "Responsive Across Breakpoints",
        desc: "Pixel-tuned layouts tested rigorously across large desktop monitors, laptops, tablets, and mobile screens.",
      },
      {
        num: "04",
        title: "Performance & SEO Foundations",
        desc: "Semantic markup, clean OpenGraph metadata, compressed assets, and fast Core Web Vitals out of the box.",
      },
    ],
    process: [
      { step: "01", title: "Messaging & Wireframe", desc: "We structure the story, section cadence, and conversion points before writing production code." },
      { step: "02", title: "Visual & Motion Direction", desc: "We align typography, dark/light surfaces, and interactive states in high-fidelity previews." },
      { step: "03", title: "Clean Production Build", desc: "Built cleanly in Next.js or Framer with responsive testing across viewports." },
      { step: "04", title: "QA & Zero-Friction Launch", desc: "Domain setup, speed verification, analytics hooks, and clean team handoff." },
    ],
  },
  "app-development": {
    slug: "app-development",
    path: "/app-development",
    num: "03",
    title: "App Development",
    tagline: "Mobile & web apps with clear flows, from early screens to a working product.",
    kicker: "03 · APP DEVELOPMENT",
    heroLead: "End-to-end product engineering combining thoughtful UX, reliable APIs, real-time state, and maintainable architecture ready to scale.",
    ctaService: "app",
    tags: ["Web & Mobile Apps", "API & Auth", "Weekly Staging"],
    turnaround: "Weekly staging builds",
    deliverables: [
      {
        num: "01",
        title: "User-First Architecture",
        desc: "Crisp authentication, onboarding flows, and zero-clutter workspaces designed around core daily actions.",
      },
      {
        num: "02",
        title: "Resilient Backend & APIs",
        desc: "Structured schemas, fast endpoints, webhooks, and third-party integrations built for real production traffic.",
      },
      {
        num: "03",
        title: "Interactive Live Interfaces",
        desc: "Optimistic UI updates, keyboard-friendly controls, and instant feedback states across desktop and mobile.",
      },
      {
        num: "04",
        title: "Production QA & Telemetry",
        desc: "Automated build checks, edge-case testing, error logging, and clean deployment pipelines.",
      },
    ],
    process: [
      { step: "01", title: "Scope & Data Model", desc: "We map user journeys, edge cases, and database/API contracts up front." },
      { step: "02", title: "Interactive Core Build", desc: "Core screens and backend endpoints go live in staging within days, not months." },
      { step: "03", title: "Iterate With Real Usage", desc: "Weekly demos let your team test real builds and refine interactions rapidly." },
      { step: "04", title: "Hardening & Release", desc: "Security checks, performance tuning, and smooth rollout to production." },
    ],
  },
  "product-design": {
    slug: "product-design",
    path: "/product-design",
    num: "04",
    title: "Product Design",
    tagline: "Research, wireframes and polished interfaces shaped around your users.",
    kicker: "04 · PRODUCT DESIGN",
    heroLead: "From UX audits to complete Figma component libraries and dev-ready prototypes—systems that help engineering ship twice as fast.",
    ctaService: "product",
    tags: ["UX Audits", "Design Systems", "Dev-Ready Figma"],
    turnaround: "System ready in 72h–2w",
    deliverables: [
      {
        num: "01",
        title: "UX Audit & Flow Mapping",
        desc: "Pinpoint friction in activation, navigation, and key workflows with actionable structural redesigns.",
      },
      {
        num: "02",
        title: "Scalable Design Tokens",
        desc: "Unified color variables, type scales, spacing grids, and states documented cleanly for developers.",
      },
      {
        num: "03",
        title: "Component Library",
        desc: "Variants, auto-layout, interactive states, and edge cases built properly inside structured Figma files.",
      },
      {
        num: "04",
        title: "Interactive Prototypes",
        desc: "Click-through flows validated before a single line of engineering code is written.",
      },
    ],
    process: [
      { step: "01", title: "Product Immersion", desc: "We walk through live flows, analytics, and user friction points alongside your team." },
      { step: "02", title: "Structural Wireframing", desc: "We test layout hierarchy and information architecture quickly before visual polish." },
      { step: "03", title: "High-Fidelity System", desc: "Every state—loading, empty, error, hover—is crafted cleanly inside Figma." },
      { step: "04", title: "Dev Handoff & Review", desc: "Specs, tokens, and direct Slack/async review alongside your engineers." },
    ],
  },
};

export const SERVICE_LIST = [
  SERVICE_PAGES["creative-posting"],
  SERVICE_PAGES["website-development"],
  SERVICE_PAGES["app-development"],
  SERVICE_PAGES["product-design"],
];
