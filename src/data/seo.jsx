import { applicationPackages, fixedPriceWebsitePackages, websitePlans } from "./packages.jsx";
import {
  BUSINESS_PHONE,
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  HOURLY_RATE,
  READINESS_REVIEW_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
  faqItems,
} from "./siteContent.jsx";

// Single source of truth for everything search engines read.
// Used by the React app (live title updates), the build-time prerender
// (static HTML per page), the sitemap and the JSON-LD structured data.

const SITE_URL = "https://clairetech.uk";
export const SITE_NAME = "ClaireTech.uk";
const SITE_EMAIL = "info@clairetech.uk";

// Paste the token Google Search Console gives you ("HTML tag" method) here
// if you verify with a meta tag instead of DNS. Leave empty otherwise.
export const GOOGLE_SITE_VERIFICATION = "";
// Same for Bing Webmaster Tools.
export const BING_SITE_VERIFICATION = "";

// Keep titles under about 60 characters and descriptions under about 155,
// or Google will cut them off in results.
export const seoRoutes = {
  "/": {
    title: `AI Consultancy, Websites & Software | ${SITE_NAME}`,
    description: `Manchester AI consultancy, website design, hosting and custom software for SMEs, charities, NGOs and associations across Greater Manchester and the UK.`,
    name: "Home",
  },
  "/ai-consultancy": {
    title: `AI Consultancy at ${HOURLY_RATE} an Hour | ${SITE_NAME}`,
    description: `Practical AI consultancy at ${HOURLY_RATE} an hour, or a fixed-price AI Readiness Review for ${READINESS_REVIEW_PRICE}. For UK SMEs, charities, NGOs and associations.`,
    name: "AI Consultancy",
  },
  "/websites": {
    title: `Website Design & Managed Hosting | ${SITE_NAME}`,
    description: `Accessible, search-ready websites for UK SMEs, charities and associations. Managed hosting from ${WEBSITE_PLAN_STARTING_PRICE} a month, or fixed-price sites from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`,
    name: "Websites",
  },
  "/applications": {
    title: `Custom Web & Desktop App Development | ${SITE_NAME}`,
    description:
      "Custom web and desktop apps, customer and member portals and AI document assistants for UK organisations. Built with Java, Spring Boot and React.",
    name: "Applications",
  },
  "/examples": {
    title: `Website and Software Examples | ${SITE_NAME}`,
    description:
      "See sample websites and try our support portal, SWAPI Explorer and AI website assistant demos. Examples of the websites and software we build.",
    name: "Examples",
  },
  "/about": {
    title: `About Our Manchester Software Studio | ${SITE_NAME}`,
    description:
      "A Manchester software studio with over 15 years of full-stack engineering experience, helping UK businesses, charities and associations use AI and software.",
    name: "About",
  },
  "/faqs": {
    title: `FAQs: AI Consultancy, Websites & Pricing | ${SITE_NAME}`,
    description: `Answers on ${HOURLY_RATE}-an-hour AI consultancy, website plans, the AI Pilot, UK GDPR and data privacy, charity budgets, ownership and ongoing support.`,
    name: "FAQs",
  },
  "/contact": {
    title: `Book a Free Intro Call | ${SITE_NAME}`,
    description:
      "Request a free 30-minute call with ClaireTech about AI consultancy, a website or custom software for your business, charity or association.",
    name: "Contact",
  },
  "/ai-consultancy-cost": {
    title: `How Much Does AI Consultancy Cost in the UK? | ${SITE_NAME}`,
    description: `Compare hourly AI consultancy at ${HOURLY_RATE}, a fixed-price readiness review and quoted development. See what affects cost and what to ask before hiring.`,
    name: "AI consultancy cost",
  },
  "/privacy": {
    title: `Enquiry Privacy | ${SITE_NAME}`,
    description:
      "How ClaireTech collects, uses and protects the information you send through the enquiry form.",
    name: "Privacy",
  },
};

export const seoPaths = Object.keys(seoRoutes);

export const getRouteSeo = (path) => seoRoutes[path];

export const canonicalFor = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// "£29" -> "29", "£149" -> "149"
const numericPrice = (price) => String(price).replace(/[^0-9.]/g, "");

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
  email: SITE_EMAIL,
  telephone: BUSINESS_PHONE,
  description:
    "Manchester software studio offering AI consultancy, website design, managed hosting and custom application development to SMEs, charities, NGOs and associations across the UK.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manchester",
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Greater Manchester" },
    { "@type": "AdministrativeArea", name: "North East England" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  currenciesAccepted: "GBP",
  knowsAbout: [
    "AI consultancy",
    "AI readiness",
    "AI workflow automation",
    "Private AI assistants",
    "Website design",
    "Managed website hosting",
    "Application development",
    "Java",
    "Spring Boot",
    "React",
    "Azure",
    "AWS",
  ],
};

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
    "One-to-one sessions with experienced engineers to plan, build, host and fix your own AI-driven website or web application, plus fixed-price AI readiness reviews.",
  provider: { "@id": organizationId },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  url: canonicalFor("/ai-consultancy"),
  offers: [readinessOffer, hourlyOffer],
};

const monthlyOffer = (plan) => ({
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

const oneOffOffer = (pack) => ({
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
  areaServed: { "@type": "Country", name: "United Kingdom" },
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
  name: "AI assistants, web and desktop applications",
  serviceType: "Custom software development",
  provider: { "@id": organizationId },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  url: canonicalFor("/applications"),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Applications",
    itemListElement: applicationPackages.map((pack) => ({
      "@type": "Offer",
      name: pack.title,
      description: pack.audience,
    })),
  },
};

const pageTypes = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/faqs": "FAQPage",
  "/examples": "CollectionPage",
};

const servicesByPath = {
  "/ai-consultancy": consultancyService,
  "/websites": websiteService,
  "/applications": applicationsService,
};

export const buildJsonLd = (path) => {
  const seo = seoRoutes[path];

  if (!seo) {
    return null;
  }

  const url = canonicalFor(path);
  const page = {
    "@type": pageTypes[path] || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: "en-GB",
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
  };
  const graph = [organization, website, page];

  if (path !== "/") {
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: seo.name, item: url },
      ],
    });
  }

  if (servicesByPath[path]) {
    graph.push(servicesByPath[path]);
  }

  if (path === "/") {
    graph.push(consultancyService);
  }

  if (path === "/faqs") {
    page.mainEntity = faqItems.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    }));
  }

  return { "@context": "https://schema.org", "@graph": graph };
};
