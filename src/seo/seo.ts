import {
  APPLICATION_QUOTE,
  applicationPackages,
  fixedPriceWebsitePackages,
  specialistServices,
  websitePlans,
} from "../features/services/packages.ts";
import { sectors } from "../features/growth/sectors.ts";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  HOURLY_RATE,
  READINESS_REVIEW_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
  faqItems,
  greaterManchesterBoroughs,
  northernRegions,
} from "../shared/siteContent.ts";

// Social sharing image. Absolute because crawlers need a full address.
export const SOCIAL_IMAGE = {
  url: "https://clairetech.uk/assets/img/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "ClaireTech consultants reviewing dashboards and workflows with a client",
};

// Single source of truth for everything search engines read.
// Used by the React app (live title updates), the build-time prerender
// (static HTML per page), the sitemap and the JSON-LD structured data.

const SITE_URL = "https://clairetech.uk";
// The picture that sits beside the home page headline. The browser is told to
// fetch it first, because it is usually the largest thing on screen.
export const LCP_IMAGES: Readonly<Record<string, string | undefined>> = {
  "/": "/assets/img/heroes/solutions.webp",
};

export const SITE_NAME = "ClaireTech.uk";

// Paste the token Google Search Console gives you ("HTML tag" method) here
// if you verify with a meta tag instead of DNS. Leave empty otherwise.
export const GOOGLE_SITE_VERIFICATION = "";
// Same for Bing Webmaster Tools.
export const BING_SITE_VERIFICATION = "";

// Profiles that belong to the business, such as its Google Business Profile,
// LinkedIn page or GitHub. Add the full addresses once they exist; search
// engines use them to connect the website with those listings.
export const SAME_AS: readonly string[] = [];

// Keep titles under about 60 characters and descriptions under about 155,
// or Google will cut them off in results.
export const seoRoutes: Readonly<
  Record<string, Readonly<{ title: string; description: string; name: string }>>
> = {
  "/": {
    title: `AI Consultancy & Automation, Manchester | ${SITE_NAME}`,
    description: `Manchester studio for AI consultancy, custom software, web design and hosting, for businesses, charities and associations in Greater Manchester and the North.`,
    name: "Home",
  },
  "/ai-consultancy": {
    title: `AI Consultancy in Manchester | ${SITE_NAME}`,
    description: `AI consultancy in Manchester for businesses and charities across the North. Practical AI advice at ${HOURLY_RATE} an hour or a fixed-price ${READINESS_REVIEW_PRICE} AI Readiness Review.`,
    name: "AI & Automation",
  },
  "/applications": {
    title: `Custom Software Development in Manchester | ${SITE_NAME}`,
    description:
      "Custom software developers in Manchester: portals, dashboards, workflow automation and AI assistants in Java, Spring Boot and React, for the North and the UK.",
    name: "Software",
  },
  "/websites": {
    title: `Website Design & Hosting in Manchester | ${SITE_NAME}`,
    description: `Website design and managed hosting in Manchester for businesses, charities and associations. Plans from ${WEBSITE_PLAN_STARTING_PRICE} a month, or fixed-price builds from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    name: "Websites",
  },
  "/manchester": {
    title: `Greater Manchester & the North of England | ${SITE_NAME}`,
    description:
      "AI consultancy, custom software, web design and hosting for organisations in all ten Greater Manchester boroughs, the North West, Yorkshire and the North East.",
    name: "Areas we serve",
  },
  "/examples": {
    title: `Our Work: Websites, Demos & Software | ${SITE_NAME}`,
    description:
      "Explore sample websites and software demos, including a customer support portal, AI product search, air-quality tracking and interactive data tools.",
    name: "Our Work",
  },
  "/about": {
    title: `About ClaireTech | Manchester Software Studio`,
    description:
      "A Manchester software studio building AI automation, custom software and websites for businesses, charities and associations across the North and the UK.",
    name: "About",
  },
  "/faqs": {
    title: `FAQs: AI, Software, Websites & Pricing | ${SITE_NAME}`,
    description: `Answers on ${HOURLY_RATE}-an-hour AI consultancy, automation, custom software, website plans, UK GDPR and data privacy, charity budgets, ownership and support.`,
    name: "FAQs",
  },
  "/contact": {
    title: `Book a Free Intro Call | ${SITE_NAME}`,
    description:
      "Request a free 30-minute call with ClaireTech about AI automation, custom software or a website for your business, charity or association in Greater Manchester.",
    name: "Contact",
  },
  "/ai-consultancy-cost": {
    title: `How Much Does AI Consultancy Cost in the UK? | ${SITE_NAME}`,
    description: `Compare ${HOURLY_RATE}-an-hour AI consultancy, a ${READINESS_REVIEW_PRICE} AI Readiness Review and quoted AI development. See what’s included and what affects your budget.`,
    name: "AI consultancy cost",
  },
  ...Object.fromEntries(
    sectors.map(({ path, seoTitle, description, name }) => [
      path,
      { title: seoTitle, description, name },
    ]),
  ),
  "/ai-funding-greater-manchester": {
    title: "AI Funding & Support in Greater Manchester 2027",
    description:
      "Free and funded AI help for Greater Manchester businesses: ChallengeAI, Made Smarter and the Business Growth Hub, with what to check first.",
    name: "AI funding guide",
  },
  "/privacy": {
    title: `Privacy Notice | ${SITE_NAME}`,
    description:
      "How ClaireTech uses what you share through enquiries, email, phone, WhatsApp and website chat, who processes it, and your privacy rights.",
    name: "Privacy",
  },
};

export const seoPaths = Object.keys(seoRoutes);

export const getRouteSeo = (path: string) =>
  Object.hasOwn(seoRoutes, path) ? seoRoutes[path] : undefined;

export const canonicalFor = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

// "£29" -> "29", "£149" -> "149"
const numericPrice = (price: string) => String(price).replace(/[^0-9.]/g, "");

const organizationId = `${SITE_URL}/#business`;
const websiteId = `${SITE_URL}/#website`;

const organization = {
  "@type": "ProfessionalService",
  "@id": organizationId,
  name: "ClaireTech",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/assets/img/favicon-large.png`,
    width: 256,
    height: 256,
  },
  email: BUSINESS_EMAIL,
  telephone: BUSINESS_PHONE,
  description:
    "Manchester software studio offering AI consultancy and automation, custom software, website design and managed hosting to businesses, charities, NGOs and associations in Greater Manchester, the North of England and across the UK.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manchester",
    addressRegion: "Greater Manchester",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "City", name: "Manchester" },
    { "@type": "AdministrativeArea", name: "Greater Manchester" },
    ...greaterManchesterBoroughs
      .filter((borough) => borough !== "Manchester")
      .map((borough) => ({ "@type": "AdministrativeArea", name: borough })),
    ...northernRegions.map(([region]) => ({ "@type": "AdministrativeArea", name: region })),
    { "@type": "Country", name: "United Kingdom" },
  ],
  currenciesAccepted: "GBP",
  knowsAbout: [
    "AI consultancy",
    "AI readiness",
    "AI workflow automation",
    "Private AI assistants",
    "AI-generated code review",
    "Custom software development",
    "Website design",
    "Managed website hosting",
    "Java",
    "Spring Boot",
    "React",
    "Azure",
    "AWS",
  ],
  ...(SAME_AS.length > 0 ? { sameAs: SAME_AS } : {}),
};

// Where each service is offered: Greater Manchester first, then the North, then the UK.
const serviceAreas = [
  { "@type": "AdministrativeArea", name: "Greater Manchester" },
  ...northernRegions.map(([region]) => ({ "@type": "AdministrativeArea", name: region })),
  { "@type": "Country", name: "United Kingdom" },
];

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: "en-GB",
  publisher: { "@id": organizationId },
};

const hourlyOffer = {
  "@type": "Offer",
  name: "Hourly AI consultancy",
  priceCurrency: "GBP",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: numericPrice(HOURLY_RATE),
    priceCurrency: "GBP",
    unitCode: "HUR",
    unitText: "hour",
  },
};

const readinessOffer = {
  "@type": "Offer",
  name: "AI Readiness Review",
  description: "A 90-minute session and written plan for businesses unsure where to start with AI.",
  price: numericPrice(READINESS_REVIEW_PRICE),
  priceCurrency: "GBP",
};

const consultancyService = {
  "@type": "Service",
  "@id": `${SITE_URL}/ai-consultancy#service`,
  name: "AI consultancy",
  serviceType: "AI consultancy",
  description:
    "One-to-one sessions to plan AI and automation, review AI-built software, and host and fix your own web application, plus fixed-price AI readiness reviews.",
  provider: { "@id": organizationId },
  areaServed: serviceAreas,
  url: canonicalFor("/ai-consultancy"),
  offers: [readinessOffer, hourlyOffer],
};

type Offer = Readonly<{ title: string; price: string; audience: string }>;
const monthlyOffer = (plan: Offer) => ({
  "@type": "Offer",
  name: plan.title,
  description: plan.audience,
  priceCurrency: "GBP",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: numericPrice(plan.price),
    priceCurrency: "GBP",
    unitCode: "MON",
    unitText: "month",
  },
});

const oneOffOffer = (pack: Offer) => ({
  "@type": "Offer",
  name: pack.title,
  description: pack.audience,
  price: numericPrice(pack.price),
  priceCurrency: "GBP",
});

const websiteService = {
  "@type": "Service",
  "@id": `${SITE_URL}/websites#service`,
  name: "Website design, hosting and management",
  serviceType: "Website design and managed hosting",
  provider: { "@id": organizationId },
  areaServed: serviceAreas,
  url: canonicalFor("/websites"),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website plans and packages",
    itemListElement: [
      ...websitePlans.map(monthlyOffer),
      ...fixedPriceWebsitePackages.map(oneOffOffer),
    ],
  },
};

const applicationsService = {
  "@type": "Service",
  "@id": `${SITE_URL}/applications#service`,
  name: "Custom software, workflow automation and AI assistants",
  serviceType: "Custom software development",
  provider: { "@id": organizationId },
  areaServed: serviceAreas,
  url: canonicalFor("/applications"),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Applications",
    itemListElement: [
      ...applicationPackages.map(({ title, audience }) => ({
        "@type": "Offer",
        name: title,
        description: audience,
      })),
      ...specialistServices.map(({ title, text }) => ({
        "@type": "Offer",
        name: title,
        description: text,
      })),
    ],
  },
};

const pageTypes: Readonly<Record<string, string | undefined>> = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/faqs": "FAQPage",
  "/examples": "CollectionPage",
};

const servicesByPath: Readonly<Record<string, object | undefined>> = {
  "/ai-consultancy": consultancyService,
  "/websites": websiteService,
  "/applications": applicationsService,
};

export const buildJsonLd = (path: string) => {
  const seo = getRouteSeo(path);

  if (!seo) {
    return null;
  }

  const url = canonicalFor(path);
  const breadcrumbId = `${url}#breadcrumb`;
  const page = {
    "@type": pageTypes[path] || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: "en-GB",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    ...(path !== "/" && { breadcrumb: { "@id": breadcrumbId } }),
    ...(path === "/faqs" && {
      mainEntity: faqItems.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    }),
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: seo.name, item: url },
    ],
  };
  const service = path === "/" ? consultancyService : servicesByPath[path];
  const graph = [
    organization,
    website,
    page,
    ...(path === "/" ? [] : [breadcrumb]),
    ...(service ? [service] : []),
  ];
  return { "@context": "https://schema.org", "@graph": graph };
};

// /llms.txt (see llmstxt.org): a plain summary of the business for AI assistants.
// The build writes it from the same data as the pages, so it never drifts from them.
export const buildLlmsTxt = () =>
  [
    `# ${SITE_NAME}`,
    "",
    "> ClaireTech is a Manchester studio offering AI consultancy and automation, custom software, website design and managed hosting to businesses, sole traders, charities and associations in Greater Manchester, the North of England and across the UK.",
    "",
    `Work is online by default, with meetings in person in Greater Manchester and the North East by arrangement. Email ${BUSINESS_EMAIL} or call ${BUSINESS_PHONE}.`,
    "",
    "## Areas served",
    "",
    `- Greater Manchester: ${greaterManchesterBoroughs.join(", ")}`,
    ...northernRegions.map(([region, places]) => `- ${region}: ${places}`),
    "- The rest of the UK, online",
    "",
    "## Prices",
    "",
    `- AI consultancy: ${HOURLY_RATE} an hour. AI Readiness Review: ${READINESS_REVIEW_PRICE}, fixed price`,
    `- Managed website plans: ${websitePlans.map(({ title, price }) => `${title} ${price} a month`).join(", ")}`,
    `- One-off websites: ${fixedPriceWebsitePackages
      .map(({ title, price, period }) => `${title}, ${price} ${period}`)
      .join("; ")}`,
    `- ${applicationPackages.map(({ title }) => title).join(", ")}: ${APPLICATION_QUOTE.toLowerCase()}`,
    "- The price shown is the price paid: no VAT is added on top",
    "",
    "## Pages",
    "",
    ...seoPaths.map(
      (path: string) =>
        `- [${seoRoutes[path].name}](${canonicalFor(path)}): ${seoRoutes[path].description}`,
    ),
    "",
  ].join("\n");
