// Dark editorial FAQs accordion section mounted on /contact above the footer.
const SECTION_ID = "asc-contact-faqs";
const STYLE_ID = "asc-contact-faqs-style";

const FAQS = [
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
];

const FAQ_CSS = `
#${SECTION_ID} {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  width: 100%;
  padding: 64px 0 40px;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-faq-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  width: 100%;
}
#${SECTION_ID} .asc-faq-kicker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(201, 208, 210, 0.05);
  border: 1px solid rgba(201, 208, 210, 0.14);
  font-family: "Fragment Mono", "Fragment Mono Placeholder", monospace;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-faq-heading {
  margin: 0;
  font-family: "Stack Sans Headline", "Stack Sans Headline Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: clamp(32px, 3.8vw, 54px);
  font-weight: 200;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--token-25c6a125-c456-4a8b-ab9f-41881ab19959, #c9d0d2);
}
#${SECTION_ID} .asc-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
}
#${SECTION_ID} .asc-faq-item {
  box-sizing: border-box;
  width: 100%;
  background: #08090a;
  border: 1px solid rgba(201, 208, 210, 0.14);
  border-radius: 14px;
  transition: border-color 0.22s ease, background-color 0.22s ease;
  overflow: hidden;
}
#${SECTION_ID} .asc-faq-item:hover,
#${SECTION_ID} .asc-faq-item[data-open="true"] {
  border-color: rgba(201, 208, 210, 0.28);
  background: #0c0e10;
}
#${SECTION_ID} .asc-faq-trigger {
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 24px;
  border: none;
  background: transparent;
  color: #e5e9ea;
  text-align: left;
  cursor: pointer;
}
#${SECTION_ID} .asc-faq-trigger:focus-visible {
  outline: 1px solid rgba(201, 208, 210, 0.45);
  outline-offset: -2px;
}
#${SECTION_ID} .asc-faq-question {
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 16.5px;
  font-weight: 400;
  line-height: 1.45;
  color: #e5e9ea;
}
#${SECTION_ID} .asc-faq-icon {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(201, 208, 210, 0.22);
  background: rgba(201, 208, 210, 0.04);
  color: #c9d0d2;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}
#${SECTION_ID} .asc-faq-trigger:hover .asc-faq-icon {
  border-color: rgba(201, 208, 210, 0.42);
}
#${SECTION_ID} .asc-faq-item[data-open="true"] .asc-faq-icon {
  background: #c9d0d2;
  border-color: #c9d0d2;
  color: #08090a;
  transform: rotate(45deg);
}
#${SECTION_ID} .asc-faq-panel {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.24s ease;
}
#${SECTION_ID} .asc-faq-item[data-open="true"] .asc-faq-panel {
  grid-template-rows: 1fr;
  opacity: 1;
}
#${SECTION_ID} .asc-faq-panel-inner {
  overflow: hidden;
  min-height: 0;
}
#${SECTION_ID} .asc-faq-answer {
  margin: 0;
  padding: 0 24px 22px;
  font-family: "Stack Sans Text", "Stack Sans Text Placeholder", sans-serif;
  font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
  font-size: 15px;
  font-weight: 300;
  line-height: 1.65;
  color: #9ea6a8;
}

@media (max-width: 809.98px) {
  #${SECTION_ID} {
    gap: 28px;
    padding: 44px 0 24px;
  }
  #${SECTION_ID} .asc-faq-trigger {
    padding: 18px 18px;
    gap: 14px;
  }
  #${SECTION_ID} .asc-faq-question {
    font-size: 15.5px;
  }
  #${SECTION_ID} .asc-faq-icon {
    width: 28px;
    height: 28px;
  }
  #${SECTION_ID} .asc-faq-answer {
    padding: 0 18px 18px;
    font-size: 14.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  #${SECTION_ID} .asc-faq-panel,
  #${SECTION_ID} .asc-faq-icon,
  #${SECTION_ID} .asc-faq-item {
    transition: none !important;
  }
}
`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildFaqSection() {
  const sec = document.createElement("section");
  sec.id = SECTION_ID;
  sec.setAttribute("data-framer-name", "FAQs");
  sec.setAttribute("aria-label", "Frequently asked questions");

  const rowsHtml = FAQS.map((item, idx) => {
    const qId = `asc-faq-q-${idx}`;
    const aId = `asc-faq-a-${idx}`;
    return `
      <div class="asc-faq-item" data-open="false">
        <button
          id="${qId}"
          class="asc-faq-trigger"
          type="button"
          aria-expanded="false"
          aria-controls="${aId}"
        >
          <span class="asc-faq-question">${escapeHtml(item.q)}</span>
          <span class="asc-faq-icon" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path d="M7 2.2v9.6M2.2 7h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
        </button>
        <div id="${aId}" class="asc-faq-panel" role="region" aria-labelledby="${qId}" aria-hidden="true">
          <div class="asc-faq-panel-inner">
            <p class="asc-faq-answer">${escapeHtml(item.a)}</p>
          </div>
        </div>
      </div>`;
  }).join("");

  sec.innerHTML = `
    <div class="asc-faq-head">
      <p class="asc-faq-kicker">FAQs</p>
      <h2 class="asc-faq-heading">Before you book</h2>
    </div>
    <div class="asc-faq-list">${rowsHtml}</div>
  `;

  wireAccordion(sec);
  return sec;
}

function wireAccordion(sec) {
  const items = [...sec.querySelectorAll(".asc-faq-item")];
  items.forEach((item) => {
    const btn = item.querySelector(".asc-faq-trigger");
    const panel = item.querySelector(".asc-faq-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const nextOpen = item.getAttribute("data-open") !== "true";
      items.forEach((other) => {
        const isTarget = other === item && nextOpen;
        other.setAttribute("data-open", String(isTarget));
        const otherBtn = other.querySelector(".asc-faq-trigger");
        const otherPanel = other.querySelector(".asc-faq-panel");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", String(isTarget));
        if (otherPanel) otherPanel.setAttribute("aria-hidden", String(!isTarget));
      });
    });
  });
}

export function initContactFaqs() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (window.__ascContactFaqsInit) return;
  window.__ascContactFaqsInit = true;

  const ensureMounted = () => {
    if (!document.head || !document.body) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = FAQ_CSS;
      document.head.appendChild(style);
    }

    const anchor =
      document.getElementById("asc-testimonials-section") ||
      document.getElementById("asc-contact-trusted-teams") ||
      document.querySelector(".asc-call-expect");
    if (!anchor) return;

    const existing = document.getElementById(SECTION_ID);
    if (!existing) {
      anchor.insertAdjacentElement("afterend", buildFaqSection());
    } else if (existing.previousElementSibling !== anchor) {
      // Keep FAQs directly after Testimonials if Testimonials mounts later.
      anchor.insertAdjacentElement("afterend", existing);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureMounted, { once: true });
  } else {
    ensureMounted();
  }

  new MutationObserver(ensureMounted).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}

initContactFaqs();
