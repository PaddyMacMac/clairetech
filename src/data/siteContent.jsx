import { APPLICATION_QUOTE, fixedPriceWebsitePackages, websitePlans } from "./packages.jsx";

export const HOURLY_RATE = "£65";
// Fixed-price entry offer for owners who are not sure where to start.
export const READINESS_REVIEW_PRICE = "£295";
export const HOURLY_RATE_LABEL = `${HOURLY_RATE} per hour`;

const [selfHostedStatic, hostedStatic, hostedWordPress] = fixedPriceWebsitePackages;
export const WEBSITE_PLAN_STARTING_PRICE = websitePlans[0].price;
export const FIXED_PRICE_WEBSITE_STARTING_PRICE = selfHostedStatic.price;

export const BUSINESS_PHONE = "+447514227397";
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE.slice(1)}`;

export const navigation = [
  ["/ai-consultancy", "AI Consultancy", "ai"],
  ["/websites", "Websites", "web"],
  ["/applications", "Applications", "webapp"],
  ["/examples", "Examples", "briefcase"],
  ["/about", "About", "about"],
  ["/faqs", "FAQs", "help"],
];

export const offerings = [
  {
    id: "consultancy",
    title: "AI Consultancy",
    price: HOURLY_RATE,
    period: "per hour",
    text: "Hands-on guidance from experienced engineers. Choose the right AI tools, automate routine work and have AI-built software reviewed before it goes live.",
    to: "/ai-consultancy",
    cta: "Explore AI consultancy",
    icon: "ai",
  },
  {
    id: "websites",
    title: "Websites",
    pricePrefix: "From",
    price: WEBSITE_PLAN_STARTING_PRICE,
    period: "per month",
    text: `Fast, accessible websites built to be found in search and by AI assistants, with hosting, security and support managed for you. Fixed-price options from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    to: "/websites",
    cta: "Compare website packages",
    icon: "web",
  },
  {
    id: "applications",
    title: "Applications",
    price: APPLICATION_QUOTE,
    text: "Customer and member portals, dashboards, desktop tools and AI assistants that answer questions from your own documents. Designed, built and supported by us.",
    to: "/applications",
    cta: "See applications",
    icon: "webapp",
  },
];

// Hero reassurance points: each one is a commitment we can stand behind.
export const trustPoints = [
  ["code", "15+ years’ experience"],
  ["shield", "UK GDPR-aware design"],
  ["calculator", "Fixed scope and price"],
  ["key", "You own your code"],
];

export const audiences = [
  [
    "briefcase",
    "Small and medium businesses",
    "Win more enquiries, answer customers faster and remove repetitive admin.",
  ],
  [
    "maintenance",
    "Sole traders and local trades",
    "A professional website and quote forms that arrive already summarised.",
  ],
  [
    "people",
    "Charities and NGOs",
    "Accessible websites and secure supporter data, with AI that respects trustee and funder duties.",
  ],
  [
    "documents",
    "Associations and membership bodies",
    "Member portals and searchable guidance that take the load off small teams.",
  ],
  [
    "support",
    "Community groups and social enterprises",
    "Affordable, easy-to-run websites and simple tools for staff and volunteers.",
  ],
  [
    "review",
    "Professional services and hospitality",
    "Booking, enquiry handling and document search that save hours every week.",
  ],
];

export const aiUseCases = [
  [
    "mail",
    "Answer enquiries faster",
    "An assistant drafts replies to customer and supporter enquiries, ready for your team to approve.",
  ],
  [
    "documents",
    "Find answers in your documents",
    "Staff and members ask questions of your policies and guidance and see the source of every answer.",
  ],
  [
    "automation",
    "Automate routine admin",
    "Quote requests, forms and reports arrive summarised and filed, linked to the tools you already use.",
  ],
  [
    "web",
    "Be found in search and AI answers",
    "Clear, well-structured website content helps Google and AI assistants understand what you offer.",
  ],
];

export const pillars = [
  [
    "code",
    "Senior engineering",
    "Over 15 years of full-stack delivery and a first-class honours degree in Computer Science, applied to every project.",
  ],
  [
    "calculator",
    "Plain-English pricing",
    "A written scope and price before work starts, with no jargon and no surprises.",
  ],
  [
    "shield",
    "Secure and responsible",
    "Designed around UK GDPR, with private AI options when information must stay in-house.",
  ],
  [
    "key",
    "Yours to keep",
    "We hand over code, content and data in a repository you control. There is no lock-in.",
  ],
];

export const processSteps = [
  [
    "videoCall",
    "Free intro call",
    "Thirty minutes to understand your goals, constraints and budget.",
  ],
  [
    "plan",
    "Written plan and price",
    "A clear scope, timescale and price, agreed before work begins.",
  ],
  [
    "code",
    "Build and test together",
    "Regular demonstrations on your real content, with a person always in charge of AI.",
  ],
  ["launch", "Launch and support", "Go-live, handover and ongoing support whenever you want it."],
];

export const serviceAreas = [
  "Greater Manchester",
  "North West",
  "North East",
  "UK-wide, online",
  "Ireland, online",
];

export const faqItems = [
  [
    "Who do you work with?",
    "We work with small and medium-sized businesses, sole traders, charities, NGOs, associations, community groups and social enterprises. Our clients are based in Greater Manchester, the North West, the North East and across the UK. We work online by default and can meet in person in Greater Manchester and the North East by arrangement.",
    "projects",
    "people",
  ],
  [
    `How does AI consultancy at ${HOURLY_RATE} an hour work?`,
    "You book a session, share your screen and we work through your project together: planning, building, hosting or fixing. You pay only for the hours you use, with no contract. Afterwards you receive short notes and clear next steps.",
    "ai",
    "videoCall",
  ],
  [
    "What is the AI Readiness Review?",
    `A fixed-price ${READINESS_REVIEW_PRICE} session for owners, directors and trustees who are unsure where to start. We spend 90 minutes understanding how you work, then within three working days send a written plan: three practical uses of AI ranked by effort and payoff, the risks to manage, and a one-page staff usage policy. If you book an AI Pilot or a build within 30 days, the fee is credited against it.`,
    "ai",
    "review",
  ],
  [
    "What can AI do for my organisation?",
    "Common starting points are an assistant that answers questions from your own documents, faster handling of repeat enquiries, and drafting or summarising routine paperwork. The AI Pilot shows you a working version on your own material before you commit to more.",
    "ai",
    "briefcase",
  ],
  [
    "Is it safe to use AI with customer or supporter information?",
    "It can be, with simple rules: which tools staff may use, what must never be pasted into them, and who checks the output. We cover this in the AI Readiness Review and can run a short staff briefing. We design around UK GDPR and agree providers and hosting before connecting any data.",
    "ai",
    "shield",
  ],
  [
    "Can you automate repetitive work with AI?",
    "Yes. Typical examples are an assistant that drafts replies to enquiries for a person to approve, quote requests that arrive already summarised, and documents that are filed and searchable. We connect the tools you already use and keep a person in charge. Quoted after a short review.",
    "ai",
    "automation",
  ],
  [
    "Can you help me build my own AI-driven website or web application?",
    "Yes. In hourly sessions we help you choose tools, structure the project, set up hosting and deploy it. We review AI-generated code for security and accessibility before launch.",
    "ai",
    "code",
  ],
  [
    "What does the AI Pilot involve?",
    "After a free call and, where useful, a Readiness Review, we quote for a working assistant on up to 50 of your documents. The pilot usually takes about two weeks. If you continue to a full build, the pilot fee is credited against it.",
    "ai",
    "launch",
  ],
  [
    "Is my data kept private?",
    "We design around UK GDPR from the start and collect only what is needed. Where data is sensitive, the assistant can run on a private model hosted on infrastructure you control, so nothing is sent to a third-party AI service. We agree access, providers and hosting with you before connecting any information.",
    "ai",
    "key",
  ],
  [
    "Will the AI get things wrong?",
    "Sometimes, which is why every answer shows the document it came from and important tasks stay in human hands. During the pilot we test with your real questions so you can judge the quality yourself.",
    "ai",
    "validate",
  ],
  [
    "What do the monthly website plans include?",
    `All monthly plans include a contact form, SEO and accessible, mobile-friendly design. Website Essentials (${websitePlans[0].price} a month) includes up to five pages, hosting, SSL, backups, a domain, one business email and security updates. Website Business (${websitePlans[1].price} a month) includes up to 15 pages, three mailboxes, monthly content changes, monitoring and priority support. AI Website (${websitePlans[2].price} a month) adds an assistant that answers visitor questions using your content.`,
    "websites",
    "calendar",
  ],
  [
    "What do the fixed-price website packages include?",
    `The hosted five-page package (${hostedStatic.price}) includes five pages and one year of hosting. Post-launch changes and business email are excluded. Hosted WordPress (${hostedWordPress.price}) includes one year of hosting, a contact form and SEO, and lets you edit your own content. With the self-hosted five-page package (${selfHostedStatic.price}), we deliver the five-page site files and you arrange hosting.`,
    "websites",
    "packages",
  ],
  [
    "Can you redesign our existing website or keep our domain and email?",
    "Yes. We review your design and content, check your domain and email setup, and plan any migration and redirects before launch so you keep your search rankings.",
    "websites",
    "web",
  ],
  [
    "Will my website be found on Google and by AI assistants?",
    "We build every site with fast loading, accessible markup, clear page structure and the metadata search engines use. That gives Google and AI assistants the best chance of understanding and recommending what you do. No one can guarantee rankings, so we never promise them.",
    "websites",
    "compass",
  ],
  [
    "Do your prices include VAT?",
    "The price you see is the price you pay. No VAT is added on top.",
    "projects",
    "calculator",
  ],
  [
    "Can you build a portal, replace a spreadsheet or connect our systems?",
    "Yes. We build customer and member portals, workflow tools and integrations with Java, Spring Boot and React. We agree features, users, data and hosting before giving you a fixed quote.",
    "projects",
    "flow",
  ],
  [
    "Can you fix or replace our old system?",
    "Usually. We review what you have, protect anything valuable and move it in careful steps to something secure and supported on Azure or AWS.",
    "projects",
    "maintenance",
  ],
  [
    "Can you work to charity and association budgets and governance?",
    "Yes. We keep scope and price clear in writing so you can report to trustees and funders, build accessible services, and design around UK GDPR for supporter, member and case data. Tell us about your funding and reporting requirements on the first call.",
    "projects",
    "documents",
  ],
  [
    "Who owns the finished website or application?",
    "You do. We hand over code in a repository you control, and your content and data stay yours. Third-party services keep their own licences and subscription terms.",
    "projects",
    "key",
  ],
  [
    "Can you help after launch?",
    "Yes. Managed monthly website plans include ongoing support. You can also book hourly consultancy for help with a website or application, or agree a monthly support plan for an application.",
    "projects",
    "support",
  ],
  [
    "How do we get started?",
    "Book a free 30-minute call or send an enquiry and tell us what you want to build or improve. We will recommend a sensible first step and agree scope and price in writing before work starts.",
    "projects",
    "chat",
  ],
];
