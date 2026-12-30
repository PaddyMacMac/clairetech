import {
  APPLICATION_QUOTE,
  fixedPriceWebsitePackages,
  websitePlans,
} from "../features/services/packages.ts";

export const HOURLY_RATE = "£65";
// Fixed-price entry offer for owners who are not sure where to start.
export const READINESS_REVIEW_PRICE = "£295";

const [selfHostedStatic, hostedStatic, hostedWordPress] = fixedPriceWebsitePackages;
export const WEBSITE_PLAN_STARTING_PRICE = websitePlans[0].price;
export const FIXED_PRICE_WEBSITE_STARTING_PRICE = selfHostedStatic.price;

export const BUSINESS_PHONE = "+447514227397";
// "+447514227397" -> "07514 227397"
export const DISPLAY_PHONE = BUSINESS_PHONE.replace(/^\+44(\d{4})(\d{6})$/, "0$1 $2");
export const BUSINESS_EMAIL = "info@clairetech.uk";
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_PHONE.slice(1)}`;
// Shown at the end of the privacy notice. Change it whenever the notice changes.
export const PRIVACY_UPDATED = "7 December 2026";

// Where ClaireTech works: the areas page, the footer link and the structured data
// all read these lists. In person means by arrangement; everything else is online.
export const greaterManchesterBoroughs = [
  "Manchester",
  "Salford",
  "Trafford",
  "Stockport",
  "Tameside",
  "Oldham",
  "Rochdale",
  "Bury",
  "Bolton",
  "Wigan",
] as const;

export const northernRegions = [
  ["North West England", "Lancashire, Cheshire, Merseyside and Cumbria"],
  ["Yorkshire and the Humber", "Leeds, Sheffield, Bradford, York and Hull"],
  ["North East England", "Newcastle, Sunderland, Durham and Teesside"],
] as const;

// Path, label and icon. The first three entries form the Services menu.
export const navigation = [
  ["/ai-consultancy", "AI & Automation", "ai"],
  ["/applications", "Software", "webapp"],
  ["/websites", "Websites", "web"],
  ["/examples", "Our Work", "briefcase"],
  ["/about", "About", "about"],
  ["/faqs", "FAQs", "help"],
  ["/manchester", "Areas", "location"],
] as const;

export const serviceNavigation = navigation.slice(0, 3);
export const otherNavigation = navigation.slice(3);

export const offerings: readonly Readonly<{
  id: string;
  icon: string;
  title: string;
  price: string;
  pricePrefix?: string;
  period?: string;
  text: string;
  to: string;
  cta: string;
}>[] = [
  {
    id: "consultancy",
    title: "AI & Automation",
    price: HOURLY_RATE,
    period: "per hour",
    text: "Take repetitive admin off your team. We help you choose the right AI tools, automate routine work and use AI safely, with a fixed-price Readiness Review to start.",
    to: "/ai-consultancy",
    cta: "Explore AI & automation",
    icon: "ai",
  },
  {
    id: "applications",
    title: "Custom Software",
    price: APPLICATION_QUOTE,
    text: "Portals, dashboards, integrations and AI document assistants that replace spreadsheets and connect the systems you already use. Designed, built and supported by us.",
    to: "/applications",
    cta: "See software options",
    icon: "webapp",
  },
  {
    id: "websites",
    title: "Websites & Hosting",
    pricePrefix: "From",
    price: WEBSITE_PLAN_STARTING_PRICE,
    period: "per month",
    text: `Fast, accessible websites built to win enquiries and be found in search and by AI assistants, with hosting, security and support managed for you. Fixed-price builds from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    to: "/websites",
    cta: "Compare website plans",
    icon: "web",
  },
] as const;

// Hero reassurance points: each one is a commitment we can stand behind.
export const trustPoints = [
  ["calculator", "Fixed scope and price"],
  ["key", "Your custom code is yours"],
  ["videoCall", "Free 30-min intro call"],
] as const;

export const audiences = [
  [
    "briefcase",
    "Businesses of all sizes",
    "Win more enquiries, answer customers faster and remove repetitive admin.",
  ],
  [
    "maintenance",
    "Sole traders and local trades",
    "A professional website, plus quote and booking forms that arrive already summarised.",
  ],
  [
    "people",
    "Charities and NGOs",
    "Accessible websites and secure supporter data, with AI that respects trustee and funder duties.",
  ],
  [
    "documents",
    "Associations and membership bodies",
    "Member portals and searchable guidance that take the load off your team.",
  ],
  [
    "support",
    "Community groups and social enterprises",
    "Affordable, easy-to-run websites and simple tools for staff and volunteers.",
  ],
  [
    "review",
    "Professional and training services",
    "Client portals, document search and joined-up systems that save hours every week.",
  ],
] as const;

export const aiUseCases = [
  [
    "automation",
    "Automate routine admin",
    "Quote requests, forms and reports arrive summarised and filed, linked to the tools you already use.",
  ],
  [
    "mail",
    "Answer enquiries faster",
    "An assistant drafts replies to customer and supporter enquiries, ready for your team to approve.",
  ],
  [
    "documents",
    "Find answers in your documents",
    "Staff and members ask questions of your policies and guidance and can check supporting sources.",
  ],
  [
    "web",
    "Be found in search and AI answers",
    "Clear, well-structured website content helps Google and AI assistants understand what you offer.",
  ],
] as const;

export const pillars = [
  [
    "code",
    "Hands-on engineering",
    "Automated testing, secure design and clean architecture, applied to projects of every size.",
  ],
  [
    "calculator",
    "Plain-English pricing",
    "A written scope and price before work starts, with no jargon and no surprises.",
  ],
  [
    "shield",
    "Secure & responsible",
    "Designed around UK GDPR, with private AI options when information must stay in-house.",
  ],
  [
    "key",
    "Yours to keep",
    "We hand over your custom code in a repository you control; third-party licences and subscriptions have their own terms.",
  ],
] as const;

export const processSteps = [
  [
    "videoCall",
    "Free intro call",
    "Thirty minutes to understand your goals, constraints and budget.",
  ],
  [
    "documents",
    "Written price plan",
    "A clear scope, timescale and price, agreed before work begins.",
  ],
  [
    "validate",
    "Build, test & demo",
    "Regular demonstrations on your real content, with a person always in charge of AI.",
  ],
  ["launch", "Launch & support", "Go-live, handover and ongoing support whenever you want it."],
] as const;

export const faqItems = [
  [
    "Who do you work with?",
    "We work with businesses of all sizes, sole traders, charities, NGOs, associations, community groups and social enterprises. We are based in Manchester and work with organisations across Greater Manchester, the North West, Yorkshire and the Humber, the North East and the rest of the UK. We work online by default and can meet in person in Greater Manchester and the North East by arrangement.",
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
    "I built an app with AI tools. Can you check it before customers use it?",
    "Yes. We review AI-generated code for security, dependencies, accessibility and performance, test it against real use, and send a written report with prioritised fixes. We can then repair it, deploy it or hand the plan to your own developer.",
    "ai",
    "validate",
  ],
  [
    "What does the AI Pilot involve?",
    "After a free call and, where useful, a Readiness Review, we quote for a working assistant on up to 50 of your documents. The pilot usually takes about two weeks. If you continue to a full build, the pilot fee is credited against it.",
    "ai",
    "launch",
  ],
  [
    "Is my data kept private?",
    "We design around UK GDPR from the start and collect only what is needed. Where data is sensitive, a language model can run on infrastructure you control. We agree data flows, access, providers and hosting for the whole solution before connecting any information.",
    "ai",
    "key",
  ],
  [
    "Will the AI get things wrong?",
    "Sometimes. Document assistants can show supporting sources, but answers and sources still need checking, and important tasks stay in human hands. During the pilot we test with your real questions so you can judge the quality yourself.",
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
    `The hosted five-page package (${hostedStatic.price}) includes five pages, one email account and one year of hosting. Ongoing management, post-launch changes and additional email accounts are excluded. Hosted WordPress (${hostedWordPress.price}) includes one year of hosting, a contact form, three email accounts and SEO, and lets you edit your own content. With the self-hosted five-page package (${selfHostedStatic.price}), we deliver the five-page site files and you arrange hosting.`,
    "websites",
    "packages",
  ],
  [
    "Can you redesign our existing website or keep our domain and email?",
    "Yes. We review your design and content, check your domain and email setup, and plan any migration and redirects before launch to help protect your existing search visibility. Rankings cannot be guaranteed.",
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
    "Yes. We build customer and member portals, workflow tools and integrations with Java, Spring Boot and React. We agree features, users, data and hosting before giving you a written quote.",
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
    "You own the custom code we build for you, and your content and data stay yours. We hand over the custom code; third-party software and services retain their own licences and subscription terms.",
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
] as const;

// Technologies and capabilities we work with, shown in the home page ticker.
export const skills = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Spring AI",
  "OpenAI, Claude, Gemini and Ollama",
  "MCP integrations",
  "SQL and APIs",
  "RAG & Document Search",
  "Azure",
  "AWS",
  "GitHub Actions CI/CD",
  "WordPress",
  "Accessible, SEO-ready builds",
  "UK GDPR-aware design",
] as const;
