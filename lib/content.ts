// Site copy and links. Edit text here; the components only lay it out.

export const CONTACT_EMAIL = "enquiry@asccentify-studio.com";

export const services = [
  {
    title: "Creative Posting",
    href: "/creative-posting",
    menuBlurb: "Planned social media visuals that keep your brand recognisable in every post.",
    description:
      "The strategic anchor for your entire presence. We bring clarity to complex business concepts by building a sharp, unified visual system designed to scale with consistency across every digital and physical brand touchpoint.",
    tags: ["Creative Direction", "Visual Language", "Brand Systems", "Logo Design", "Rebranding", "Motion", "Implementation"],
  },
  {
    title: "Website Development",
    href: "/website-development",
    menuBlurb: "Fast, responsive websites that explain what you do and make contact easy.",
    description:
      "Where positioning meets digital execution. We design and build websites that reflect the true weight of your operations. No generic templates. Just a focused visual narrative built to establish trust and prompt serious inquiries.",
    tags: ["Web Design", "UX Design", "Information Architecture", "Copywriting", "Interaction", "Motion", "Audits"],
  },
  {
    title: "App Development",
    href: "/app-development",
    menuBlurb: "Mobile apps with clear flows, from early screens to a working product.",
    description:
      "Mobile apps built around clear user flows, from early wireframes to a production-ready release. We craft fast, intuitive iOS and Android experiences with responsive motion, thoughtful interactions, and clean engineering handoff.",
    tags: ["iOS & Android", "User Flows", "UI Design", "Prototyping", "Interaction", "Development Handoff"],
  },
  {
    title: "Product Design",
    href: "/product-design",
    menuBlurb: "Research, wireframes and polished interfaces shaped around your users.",
    description:
      "Turning raw concepts into a complete digital product. We handle the complete design process, defining how your product works, looks, and feels in action. From intuitive UX and sharp UI to interactive motion and a design system built to scale.",
    tags: [
      "UI Design",
      "UX Design",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Interaction",
      "Motion",
      "Design Systems",
      "Development Handoff",
    ],
  },
] as const;

export type Service = (typeof services)[number];

/** Home page "Recent Work" cards, in order. `image` is a name in public/images/work/ (800 and 1600 wide WebP). */
export const recentWork = [
  {
    label: "Agency Website",
    title: "An AI SEO agency that looks as sharp as it ranks.",
    href: "/work/bsr",
    image: "outsmartt",
    alt: "OutSmartt AI SEO agency website on a laptop",
  },
  {
    label: "SaaS Landing Pages",
    title: "From AI idea to a page that converts on sight.",
    href: "/work/ewm",
    image: "thumbplay",
    alt: "Thumbplay SaaS landing page on a laptop",
  },
  {
    label: "Creative Agency",
    title: "A type-first site as bold as the studio behind it.",
    href: "/work/kadenco",
    image: "thumbpin",
    alt: "Thumbpin creative agency website",
  },
  {
    label: "Social Media Content",
    title: "Backend code, turned into scroll-stopping posts.",
    href: "https://www.instagram.com/backendengineer.in/",
    image: "backendengineer",
    alt: "Backend Engineer Instagram content on a laptop and phone",
  },
] as const;

export const stats = [
  { value: "10+", label: "Years in design" },
  { value: "10", label: "Features & recognitions" },
  { value: "50+", label: "Brands designed for, and counting…" },
] as const;

export const trustedTeams = [
  { name: "OutSmartt", src: "/images/logos/outsmartt.png", width: 420, height: 62, className: "logo-outsmartt" },
  { name: "Thumbpin", src: "/images/logos/thumbpin.png", width: 178, height: 18, className: "logo-thumbpin" },
  { name: "Scale Engineer", src: "/images/logos/scale-engineer.png", width: 330, height: 41, className: "logo-scale" },
  { name: "LoopCV", src: "/images/logos/loopcv.png", width: 911, height: 246, className: "logo-loopcv" },
] as const;

/** "How it works" steps on the Creative Posting page. */
export const creativePostingSteps = {
  eyebrow: "How it works",
  heading: "From brief to your feed",
  lede: "Your feed is often the first place people meet your brand. We plan, design and publish it so every post looks unmistakably yours.",
  steps: [
    {
      title: "Understand your needs",
      description: "A short call to learn your audience, goals and platforms, so every post has a purpose.",
      tags: ["Discovery", "Audience", "Goals"],
      illustration: "brief",
    },
    {
      title: "Pull your brand colours",
      description: "We turn your colours, type and tone into a simple kit that keeps every post consistent.",
      tags: ["Colours", "Typography", "Visual Kit"],
      illustration: "palette",
    },
    {
      title: "Build and post content",
      description: "We design the creatives, plan the calendar and publish to your channels on time.",
      tags: ["Calendar", "Design", "Publishing"],
      illustration: "publish",
    },
  ],
} as const;
