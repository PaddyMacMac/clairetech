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
    text: `Book practical AI advice or a focused working session at ${HOURLY_RATE} an hour. Larger automation builds are scoped and quoted separately.`,
    to: "/ai-consultancy",
    cta: "Explore AI & automation",
    icon: "ai",
  },
  {
    id: "applications",
    title: "Custom Software",
    price: APPLICATION_QUOTE,
    text: "Replace spreadsheets and email chains with a portal, dashboard or workflow tool. Scope and price are agreed before development.",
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
    text: `A clear, accessible website with hosting and security looked after. One-off builds start at ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    to: "/websites",
    cta: "Compare website plans",
    icon: "web",
  },
] as const;

// Hero reassurance points: each one is a commitment we can stand behind.
export const trustPoints = [
  ["calculator", "Price agreed before work starts"],
  ["key", "You own the code we build"],
  ["videoCall", "Free 30-minute call, no obligation"],
] as const;

export const audiences = [
  [
    "briefcase",
    "Businesses and local trades",
    "Handle enquiries, bookings and routine admin faster.",
  ],
  [
    "people",
    "Charities and community groups",
    "Make volunteer, supporter and routine admin easier to manage.",
  ],
  [
    "documents",
    "Membership and professional bodies",
    "Give members easier access to requests and current guidance.",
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

// Answers to the worries a first-time visitor is likely to have.
export const homeQuestions = [
  [
    "calculator",
    "What will it cost?",
    `AI advice is ${HOURLY_RATE} an hour and websites start at ${WEBSITE_PLAN_STARTING_PRICE} a month. Custom software is priced in writing first.`,
  ],
  [
    "shield",
    "Is your information safe?",
    "Before connecting data, we agree what is used, where it goes and who can access it.",
  ],
  [
    "review",
    "What if AI gets it wrong?",
    "It can. We test with your examples and keep a person in control of important replies.",
  ],
] as const;

export const processSteps = [
  [
    "videoCall",
    "Free 30-minute call",
    "Thirty minutes to understand your goals, constraints and budget.",
  ],
  [
    "documents",
    "Written price plan",
    "A clear scope, timescale and price, agreed before work begins.",
  ],
  [
    "validate",
    "Build, test & launch",
    "Test with your content, launch with you, then agree handover and any ongoing support.",
  ],
] as const;

export const faqItems = [
  [
    `How does AI consultancy at ${HOURLY_RATE} an hour work?`,
    "Book a screen-sharing session and work through a task with an engineer, such as choosing a tool, planning a workflow or getting a build unstuck. Pay only for the time used, with no contract.",
    "ai",
    "videoCall",
  ],
  [
    "What is the AI Readiness Review?",
    `For ${READINESS_REVIEW_PRICE}, we spend 90 minutes understanding your work, then send a written plan within three working days: three AI opportunities ranked by effort and payoff, key risks and a one-page staff policy. The fee is credited against an AI Pilot or build booked within 30 days.`,
    "ai",
    "review",
  ],
  [
    "What work can AI help with?",
    "Useful first projects include answering questions from your documents, drafting repeat replies, summarising paperwork or routing enquiries. We can test a working assistant on your material in an AI Pilot before you decide whether to expand it.",
    "ai",
    "automation",
  ],
  [
    "How do you keep AI use safe and private?",
    "AI can make mistakes, so we test with your examples, show sources where available and keep people responsible for important decisions. Before connecting information, we agree data flows, access and providers; sensitive models can run on infrastructure you control.",
    "ai",
    "shield",
  ],
  [
    "What do the monthly website plans cost, and do prices include VAT?",
    `Plans start at ${websitePlans[0].price} a month for up to five pages, hosting, SSL, backups and one email account. Business is ${websitePlans[1].price} a month for up to 15 pages, three mailboxes and monthly content changes. AI Website is ${websitePlans[2].price} a month and adds an assistant using your content. Prices shown are the prices you pay; no VAT is added on top.`,
    "websites",
    "calendar",
  ],
  [
    "What do the fixed-price website packages include?",
    `The hosted five-page site (${hostedStatic.price}) includes one email account and one year of hosting; extra email accounts, ongoing management and post-launch changes are not included. Hosted WordPress (${hostedWordPress.price}) is editable and includes one year of hosting. The self-hosted five-page site (${selfHostedStatic.price}) is delivered as files for you to host. No VAT is added on top.`,
    "websites",
    "packages",
  ],
  [
    "Can you redesign my site and help with Google visibility?",
    "Yes. We can review your existing content, domain and email, and plan migration and redirects. We build accessible pages with clear structure and search metadata, but no one can guarantee search rankings.",
    "websites",
    "web",
  ],
  [
    "Can you build a portal, replace a spreadsheet or connect our systems?",
    "Yes. We build customer and member portals, workflow tools and system integrations. We agree features, users, data and hosting before giving you a written quote.",
    "projects",
    "flow",
  ],
  [
    "Who owns the finished website or application?",
    "You own the custom code we build, and your content and data stay yours. Third-party software and services retain their own licences and subscription terms. We can also agree support after launch.",
    "projects",
    "key",
  ],
  [
    "Who do you work with and where?",
    "We work with businesses, sole traders, charities, associations and community groups across the UK. We are based in Manchester, work online by default and can meet in Greater Manchester and the North East by arrangement.",
    "projects",
    "location",
  ],
  [
    "Can you work to charity budgets and governance needs?",
    "Yes. We agree scope and price in writing for trustees and funders, design around data and accessibility needs, and can stage larger projects to fit funding.",
    "projects",
    "documents",
  ],
  [
    "How do we get started?",
    "Book a free 30-minute call or send an enquiry. We will recommend a practical first step and agree scope and price in writing before work starts.",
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
