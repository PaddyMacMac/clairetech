import { APPLICATION_QUOTE, fixedPriceWebsitePackages, websitePlans } from "./packages.jsx";

export const HOURLY_RATE = "£65";
// Fixed-price entry offer for owners who are not sure where to start.
export const READINESS_REVIEW_PRICE = "£295";
export const HOURLY_RATE_LABEL = `${HOURLY_RATE} per hour`;

const [selfHostedStatic, hostedStatic, hostedWordPress] = fixedPriceWebsitePackages;
export const WEBSITE_PLAN_STARTING_PRICE = websitePlans[0].price;
export const FIXED_PRICE_WEBSITE_STARTING_PRICE = selfHostedStatic.price;

// Shown on pricing pages.
// Change this one line if you ever register for VAT.
export const VAT_NOTE = "All prices are final. No VAT is added.";

export const BUSINESS_PHONE = "+447514227397";
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE.slice(1)}`;

export const navigation = [
  ["/", "Home", "home"],
  ["/ai-consultancy", "AI Consultancy", "ai"],
  ["/websites", "Websites", "web"],
  ["/applications", "Applications", "webapp"],
  ["/solutions", "Solutions", "flow"],
  ["/portfolio", "Portfolio", "briefcase"],
  ["/about", "About", "about"],
  ["/faqs", "FAQs", "help"],
  ["/contact", "Contact", "mail"],
];

export const mobileSectionByRoute = {
  "/": "mobile-home",
  "/ai-consultancy": "mobile-consultancy",
  "/websites": "mobile-websites",
  "/applications": "mobile-applications",
  "/portfolio": "mobile-portfolio",
  "/about": "mobile-about",
  "/faqs": "mobile-faqs",
  "/contact": "mobile-contact",
  "/solutions": "mobile-solutions",
  "/privacy": "mobile-privacy",
};

export const mobileNavigation = navigation.map(([path, label, icon]) => [
  path,
  label,
  mobileSectionByRoute[path],
  icon,
]);

export const offerings = [
  {
    id: "consultancy",
    title: "AI Consultancy",
    price: HOURLY_RATE,
    period: "per hour",
    text: `Not sure where to start? Begin with a ${READINESS_REVIEW_PRICE} AI Readiness Review, then work one-to-one with a developer by the hour.`,
    to: "/contact#consultancy",
    cta: "Book a session",
    icon: "ai",
  },
  {
    id: "websites",
    title: "Websites",
    price: `From ${WEBSITE_PLAN_STARTING_PRICE}`,
    period: "per month",
    text: `Choose a managed monthly plan or a fixed-price static or WordPress website from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    to: "/websites",
    cta: "Compare website packages",
    icon: "web",
  },
  {
    id: "applications",
    title: "Applications",
    price: APPLICATION_QUOTE,
    text: "AI assistants on your own documents, plus web and desktop applications built around how you work.",
    to: "/applications",
    cta: "See applications",
    icon: "webapp",
  },
];

export const faqItems = [
  [
    `How does AI consultancy at ${HOURLY_RATE} an hour work?`,
    "You book a session, share your screen and we work through your project together: planning, building, hosting or fixing. You pay for the hours you use, with no contract. Afterwards you receive short notes and clear next steps.",
  ],
  [
    "What is the AI Readiness Review?",
    `A fixed-price ${READINESS_REVIEW_PRICE} session for owners who are unsure where to start. We spend 90 minutes understanding how you work, then within three working days send a written plan: three practical uses of AI ranked by effort and payoff, the risks to manage, and a one-page staff usage policy. If you book an AI Pilot or a build within 30 days, the fee is credited against it.`,
  ],
  [
    "Is it safe to use AI with customer information?",
    "It can be, with simple rules: which tools staff may use, what must never be pasted into them, and who checks the output. We cover this in the AI Readiness Review and can run a short staff briefing. We design around UK GDPR and agree providers and hosting before connecting any data.",
  ],
  [
    "Can you automate repetitive work with AI?",
    "Yes. Typical examples are an assistant that drafts replies to customer enquiries for a person to approve, quote requests that arrive already summarised, and documents that are filed and searchable. We connect the tools you already use and keep a person in charge. Quoted after a short review.",
  ],
  [
    "Can you help me build my own AI-driven website or web application?",
    "Yes. That is exactly what hourly consultancy is for. We help you choose tools, structure your project, set up hosting and deploy it, and we review what your AI tools produce so it is secure, accessible and ready for real visitors.",
  ],
  [
    "What do the monthly website plans include?",
    `All monthly plans include a contact form and SEO. Website Essentials (${websitePlans[0].price} a month) includes up to five pages, hosting, SSL, backups, a domain, one business email and security updates. Website Business (${websitePlans[1].price} a month) includes up to 15 pages, three mailboxes, monthly content changes, monitoring and priority support. AI Website (${websitePlans[2].price} a month) adds an assistant that answers visitor questions using your content.`,
  ],
  [
    "What do the fixed-price website packages include?",
    `The hosted static package (${hostedStatic.price}) includes five pages and one year of hosting. Post-launch changes and business email are excluded. Hosted WordPress (${hostedWordPress.price}) includes one year of hosting, a contact form and SEO, and lets you edit your own content. With the self-hosted static package (${selfHostedStatic.price}), we deliver the five-page site files and you arrange hosting.`,
  ],
  [
    "Do your prices include VAT?",
    "The price you see is the price you pay. No VAT is added on top.",
  ],
  [
    "What can AI do for my business?",
    "Most small organisations start with one of three things: an assistant that answers questions from your own documents, faster handling of repeat enquiries, or drafting and summarising of routine paperwork. The AI Pilot shows you a working version on your own material before you commit to more.",
  ],
  [
    "What does the AI Pilot involve?",
    "We start with a free scoping call, then quote for a working assistant on up to 50 of your documents. The pilot usually takes about two weeks. If you continue to a full build, the pilot fee is credited against it.",
  ],
  [
    "Is my data kept private?",
    "We design around UK GDPR from the start and collect only what is needed. Where data is sensitive, the assistant can run on a private model hosted on infrastructure you control, so nothing is sent to a third-party AI service. We agree access, providers and hosting with you before connecting any information.",
  ],
  [
    "Will the AI get things wrong?",
    "Sometimes, which is why every answer shows the document it came from and important tasks stay in human hands. During the pilot we test with your real questions so you can judge the quality yourself.",
  ],
  [
    "Can you redesign our existing website or keep our domain and email?",
    "Yes. We review your content, navigation and design, then agree what to keep. We check who controls the domain and how email is hosted, and plan any move and redirects so nothing is interrupted.",
  ],
  [
    "Can you build a portal, replace a spreadsheet or connect our systems?",
    "Yes. We build web and desktop applications with Java, Spring Boot and React, including customer and staff portals, workflow tools and API integrations. We scope the features, users, data and hosting with you, then give a fixed price before work starts.",
  ],
  [
    "Can you fix or replace our old system?",
    "Usually. We review what you have, protect anything valuable and move it in careful steps to something secure and supported on Azure or AWS.",
  ],
  [
    "Who owns the finished website or application?",
    "You do. We hand over code in a repository you control, and your content and data stay yours. Third-party services keep their own licences and subscription terms.",
  ],
  [
    "Can you help after launch?",
    "Yes. Managed monthly website plans include ongoing support. You can also book hourly consultancy for help with a website or application, or agree a monthly support plan for an application.",
  ],
  [
    "How do we get started?",
    "Send an enquiry and tell us what you want to build or improve. We will recommend a sensible first step and agree scope and price in writing before work starts.",
  ],
];
