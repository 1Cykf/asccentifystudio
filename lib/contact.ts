/** Copy for the /contact ("Talk to an expert") page. */

export const contactMeta = {
  title: "Book a Free Discovery Call | Asccentify Studio",
  description:
    "Contact us to discuss visual identity, website or product design, a focused project, ongoing collaboration or partnering with your team.",
};

/** Cal.com booking embed shown inline on the page. */
export const calBooking = {
  namespace: "30min",
  calLink: "asccentify-studio/30min",
};

export const expectSteps = [
  {
    title: "We get to know your business",
    description:
      "Your goals, your customers, and what's slowing you down, whether that's a website that doesn't convert or hours lost to manual work.",
  },
  {
    title: "We look at what you have",
    description:
      "Your current site or app, the tools you use, and the workflows behind them, so we can see where you're losing visitors, leads or time.",
  },
  {
    title: "We map out the plan",
    description:
      "Whether it's a new website, an app or an AI automation, you leave knowing what to build first, how long it takes and what it'll cost.",
  },
] as const;

export type TestimonialLogo = "thumbpin" | "scale" | "outsmartt" | "backend";

export const testimonials: {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  logo: TestimonialLogo;
}[] = [
  {
    name: "Brajesh Pathak",
    role: "Founder & CEO, Thumbpin",
    quote:
      "No endless back-and-forth, no 40-page decks. They asked the right questions, showed us something good fast, and shipped on time.",
    avatar: "/images/testimonials/brajesh.webp",
    logo: "thumbpin",
  },
  {
    name: "Rohit Lakhotia",
    role: "Owner, Scale Engineer",
    quote: "We’d built a great product that nobody knew about. Asccentify changed that, without us burning money on ads.",
    avatar: "/images/testimonials/rohit.webp",
    logo: "scale",
  },
  {
    // No quote supplied yet: the card renders an empty quote area until one is added.
    name: "Prafull Kumar",
    role: "Founder & CEO, Outsmartt",
    quote: "",
    avatar: "/images/testimonials/prafull.webp",
    logo: "outsmartt",
  },
  {
    name: "Sparsh Sharma",
    role: "Owner, Backend Engineer",
    quote:
      "They didn’t just run campaigns and send us reports. They understood the product, found the angle that worked, and kept doubling down on it.",
    avatar: "/images/testimonials/sparsh.webp",
    logo: "backend",
  },
];

export const faqs = [
  {
    q: "What does Asccentify Studio do?",
    a: "We design and build websites, web apps and mobile apps. We also set up AI automations that take repetitive work off your team's plate. Once the product is live, we help it grow through marketing campaigns and organic growth.",
  },
  {
    q: "Who do you work with?",
    a: "Startups, growing businesses and creative brands that need a digital product built well, or an existing one that works harder. Our clients include product companies, agencies and service businesses across India and abroad.",
  },
  {
    q: "Do we need to meet in person?",
    a: "No. We're a remote-first studio based in Gurugram, and we run everything online, from the first call to launch. You get regular updates, shared progress links and a direct line to the people doing the work.",
  },
  {
    q: "What kind of AI automation do you build?",
    a: "Mostly the repetitive work that eats your team's week: lead follow-ups, data entry, reporting, customer support replies and moving information between your tools. We start with the tasks that cost you the most time and automate those first.",
  },
  {
    q: "How do you approach marketing and growth?",
    a: "We focus on campaigns and organic growth that compound, rather than paid ads you have to keep feeding. That means understanding your product, finding the angle that resonates with your audience, and doubling down on what works.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the project, but we always aim to deliver as fast as possible. You'll get a clear timeline after the discovery call, before any work starts.",
  },
  {
    q: "How much does it cost?",
    a: "Every project is scoped individually, so we don't use fixed packages. After the call, we send a proposal with the scope, timeline and cost laid out, with no surprises later.",
  },
  {
    q: "What happens after launch?",
    a: "We don't disappear. We offer ongoing support, updates and growth work, so your website, app or automation keeps improving after it goes live.",
  },
] as const;
