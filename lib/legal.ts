// Wording of the Privacy Policy (/privacy-policy) and the Terms & Conditions (/terms-conditions). The layout is components/LegalPage.tsx.

export type LegalDocument = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Shown as "Last updated: ..." under the title. */
  updated?: string;
  intro: string;
  /** Each body entry is a paragraph, or a bullet list when it is an array. The site's email and web address become links. */
  sections: { heading: string; body: (string | string[])[] }[];
};

/** Privacy Policy. */
export const privacyPolicy: LegalDocument = {
  path: "/privacy-policy",
  metaTitle: "Privacy Policy | Asccentify Studio",
  metaDescription: "What information Asccentify Studio collects through this website, why we collect it, how long we keep it and the choices you have.",
  title: "Privacy Policy",
  intro: "Asccentify Studio (Asccentify Studio) respects your privacy. This policy explains what information we collect through this website, why, and what choices you have. It applies to https://asccentify-studio.com and doesn't cover third-party sites we link to.",
  sections: [
    {
      heading: "1. Information You Give Us Directly",
      body: [
        "If you reach out through our contact form, email us, message us on social media, or book a call through our scheduling tool, we collect what you provide: typically your name, email address, phone number, and whatever project details you share. We use this only to respond to your enquiry and, if it turns into a project, to deliver it.",
      ],
    },
    {
      heading: "2. Information Collected Automatically",
      body: [
        "Like most websites, our hosting provider logs standard technical information for every visit (IP address, browser type, pages requested, and timestamps) for security and performance purposes. We don't currently run visitor analytics tracking on this site. If we add an analytics tool such as Google Analytics in the future, we'll update this policy and the cookie policy to reflect exactly what it collects.",
      ],
    },
    {
      heading: "3. Third-Party Services We Use",
      body: [
        "Cal.com. Our \"Book 1:1 meeting\" feature embeds Cal.com's scheduling tool. When you use it, your interaction is subject to Cal.com's own privacy policy, not just ours, since the booking data is handled on their platform.",
        "Hosting and infrastructure. This site is served through standard cloud hosting and deployment infrastructure, which processes technical request data as part of normal operation.",
      ],
    },
    {
      heading: "4. How We Use Your Information",
      body: [
        [
          "To respond to enquiries and discuss potential projects.",
          "To deliver, invoice, and support work for active or completed client projects.",
          "To keep the site secure and working correctly.",
        ],
        "We don't sell your personal information to anyone, for any reason.",
      ],
    },
    {
      heading: "5. How Long We Keep It",
      body: [
        "Enquiry details for projects that don't go ahead are kept only as long as reasonably needed to follow up, then deleted. Client project records are kept for as long as the business relationship continues, plus any period required for accounting or legal purposes after.",
      ],
    },
    {
      heading: "6. Your Rights",
      body: [
        "Under India's Digital Personal Data Protection Act, 2023, and as a matter of general practice, you can ask us what personal information we hold about you, ask us to correct it, or ask us to delete it. Email enquiry@asccentify-studio.com and we'll respond within a reasonable time.",
        "Children. This website and our services are intended for businesses and individuals over 18. We don't knowingly collect information from children.",
      ],
    },
    {
      heading: "7. Changes To This Policy",
      body: [
        "We'll update the date at the top of this page whenever this policy changes materially, particularly if we add new tools that collect visitor data.",
      ],
    },
    {
      heading: "8. Contact",
      body: [
        "Questions about this policy or your data can be sent to enquiry@asccentify-studio.com",
      ],
    },
  ],
};

/** Terms & Conditions. */
export const termsAndConditions: LegalDocument = {
  path: "/terms-conditions",
  metaTitle: "Terms & Conditions | Asccentify Studio",
  metaDescription: "The terms that cover using the Asccentify Studio website and working with us on design and development projects.",
  title: "Terms & Conditions",
  updated: "December 2026",
  intro: "These terms govern your use of the Asccentify Studio website (https://asccentify-studio.com) and the design and development services we provide. By using this website or engaging us for a project, you agree to these terms. If you don't agree, please don't use the site or our services.",
  sections: [
    {
      heading: "Who We Are",
      body: [
        "Asccentify Studio is a remote-first web, app and AI automation design studio, registered in Gurugram, Haryana, India. We work with clients across India and internationally, and we collaborate entirely online, from discovery to delivery. You can reach us at enquiry@asccentify-studio.com.",
      ],
    },
    {
      heading: "Use Of This Website",
      body: [
        "The content on this site, including copy, design, case studies, blog posts, graphics and code shown as examples of our work, is provided for informational purposes. You may browse and share links to it, but you may not copy, reproduce, or repurpose our design work, written content, or branding as your own without written permission.",
      ],
    },
    {
      heading: "Project Engagements",
      body: [
        "Any actual client project (scope, pricing, timelines, deliverables, payment terms and intellectual property ownership on completion) is governed by the separate written proposal or contract agreed between Asccentify Studio and the client for that engagement, not by this page. Where the two conflict, the signed project agreement takes priority.",
      ],
    },
    {
      heading: "Intellectual Property",
      body: [
        "Unless otherwise agreed in a signed project contract, all designs, code, and content on this website remain the property of Asccentify Studio. Case studies describe real work delivered for real clients; where a client requests confidentiality, we either omit the project or describe it without identifying details.",
      ],
    },
    {
      heading: "No Warranty",
      body: [
        "This website and its content are provided \"as is,\" without warranties of any kind, express or implied. We take reasonable care to keep information accurate and current, but we don't guarantee it's complete or error-free at all times.",
      ],
    },
    {
      heading: "Limitation Of Liability",
      body: [
        "To the extent permitted by law, Asccentify Studio isn't liable for any indirect, incidental, or consequential loss arising from your use of this website. This doesn't limit liability that can't lawfully be excluded.",
      ],
    },
    {
      heading: "Governing Law",
      body: [
        "These terms are governed by the laws of India, and any dispute arising from them falls under the jurisdiction of the courts in Gurugram, Haryana.",
      ],
    },
    {
      heading: "Changes",
      body: [
        "We may update these terms as the studio and its services evolve. Material changes will update the date above. Continued use of the site after a change means you accept the updated terms.",
      ],
    },
    {
      heading: "Contact",
      body: [
        "Questions about these terms can be sent to enquiry@asccentify-studio.com.",
      ],
    },
  ],
};
