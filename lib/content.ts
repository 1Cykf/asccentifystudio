// Site copy and links. Edit text here; the components only lay it out.

export const CONTACT_EMAIL = "enquiry@asccentify-studio.com";
/** Opens a new Gmail message to the studio. */
export const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;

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
  { name: "OutSmartt", src: "/images/logos/outsmartt.png", width: 420, height: 62, logo: "outsmartt" },
  { name: "Thumbpin", src: "/images/logos/thumbpin.png", width: 178, height: 18, logo: "thumbpin" },
  { name: "Scale Engineer", src: "/images/logos/scale-engineer.png", width: 330, height: 41, logo: "scale" },
  { name: "LoopCV", src: "/images/logos/loopcv.png", width: 911, height: 246, logo: "loopcv" },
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

/** "How it works" steps on the Website Development page. */
export const websiteDevelopmentSteps = {
  eyebrow: "How it works",
  heading: "See it as we build it",
  lede: "You follow the site from the first page to launch. Check each version, tell us what to change, and your feedback goes into the next one.",
  steps: [
    {
      title: "Choose a technology",
      description: "We compare the options with you and pick the one that suits your site and your team.",
      tags: ["Next.js", "React", "Webflow"],
      illustration: "stack",
    },
    {
      title: "Share assets and copy",
      description: "Send us your logo, images and text. We sort them page by page and flag what's missing.",
      tags: ["Logo", "Images", "Copy"],
      illustration: "assets",
    },
    {
      title: "Review as we build",
      description: "Open the site while it's being built, leave your feedback and check every new version.",
      tags: ["Preview", "Feedback", "Iterate"],
      illustration: "review",
    },
  ],
} as const;

/** "What we measure" section on the Creative Posting page. */
export const creativePostingImpact = {
  eyebrow: "What we measure",
  heading: "How we know it works",
  lede: "Likes are easy to chase. We track the signals that show people remember your brand, come back to it and get in touch.",
};

/** Questions on the Creative Posting page (also sent to search engines as FAQ data, see lib/seo.ts). */
export const creativePostingFaqs = {
  eyebrow: "FAQs",
  heading: "Good to know first",
  lede: "Straight answers on what we handle, and what no studio can promise.",
  items: [
    {
      q: "What does Creative Posting include?",
      a: "We learn your audience and goals, turn your colours, type and tone into a simple visual kit, then design your posts, stories and reels. We also plan the calendar and publish everything to your channels.",
    },
    {
      q: "Do you guarantee reach, followers or sales?",
      a: "No. Reach depends on the platform's algorithm, your audience, your market and how much you spend on ads, and nobody controls all of that. What we take responsibility for is the work itself: well-designed, on-brand content, posted on time.",
    },
    {
      q: "Do we need to run ads?",
      a: "Not to get started. Good content can grow without ads, but organic reach is usually slower and harder to predict. If you need to reach a lot of new people quickly, you will most likely need an ad budget behind your best posts.",
    },
    {
      q: "Why does one post do well and another doesn't?",
      a: "Platforms test each post with a small group of people first, then decide how far to show it. Timing, topic, format and competition all play a part, so some ups and downs are normal. We look at the pattern across many posts, not at a single one.",
    },
    {
      q: "How soon will we see results?",
      a: "A consistent, recognisable feed shows from the first set of posts. Growth in reach and enquiries takes longer and is different for every brand, so we won't promise a date.",
    },
    {
      q: "How will we know if it's working?",
      a: "We look at reach, saves, shares and the enquiries that start from your posts. They tell you more than likes do, and they help us decide what to make next.",
    },
    {
      q: "Which platforms do you post on?",
      a: "Instagram, LinkedIn, Facebook, YouTube and Reddit. We choose the right ones with you on the first call, based on where your audience spends time. It's better to do one or two platforms well than to post everywhere.",
    },
    {
      q: "What do you need from us?",
      a: "Your logo and any brand colours or fonts you already use, details about your products or services, and access to publish on your accounts. If you don't have brand guidelines, we work from your website and past posts.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on how many posts you need, the formats and the platforms, so we don't use fixed packages. After a call, we send a proposal with the scope and cost laid out.",
    },
  ],
} as const;

/** Closing call to action on the Creative Posting page. The platform names take turns at the end of the heading. */
export const creativePostingCta = {
  heading: ["Get yourself", "posted on"],
  platforms: ["Instagram", "LinkedIn", "Facebook", "YouTube", "Reddit"],
  lede: "You run the business. We plan, design and publish the posts that keep people coming back to it.",
} as const;
