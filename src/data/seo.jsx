import {
  applicationPackages,
  fixedPriceWebsitePackages,
  websitePlans,
} from "./packages.jsx";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  HOURLY_RATE,
  READINESS_REVIEW_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
  faqItems,
} from "./siteContent.jsx";

// Single source of truth for everything search engines read.
// Used by the React app (live title updates), the build-time prerender
// (static HTML per page), the sitemap and the JSON-LD structured data.

export const SITE_URL = "https://clairetech.uk";
export const SITE_NAME = "ClaireTech.uk";
export const SITE_EMAIL = "info@clairetech.uk";
export const SOCIAL_IMAGE = `${SITE_URL}/assets/img/social-preview.jpg`;
export const SOCIAL_IMAGE_ALT =
  "ClaireTech: AI consultancy, websites and applications";

// Paste the token Google Search Console gives you ("HTML tag" method) here
// if you verify with a meta tag instead of DNS. Leave empty otherwise.
export const GOOGLE_SITE_VERIFICATION = "";
// Same for Bing Webmaster Tools.
export const BING_SITE_VERIFICATION = "";

// Keep titles under about 60 characters and descriptions under about 155,
// or Google will cut them off in results.
export const seoRoutes = {
  "/": {
    title: `AI Consultancy, Websites & Applications | ${SITE_NAME}`,
    description: `Manchester AI consultancy: a ${READINESS_REVIEW_PRICE} AI Readiness Review, help at ${HOURLY_RATE} an hour, plus websites and custom applications.`,
    name: "Home",
  },
  "/ai-consultancy": {
    title: `AI Consultancy at ${HOURLY_RATE} an Hour | ${SITE_NAME}`,
    description: `Not sure where to start with AI? Book a ${READINESS_REVIEW_PRICE} AI Readiness Review, or work with a developer at ${HOURLY_RATE} an hour. No contract.`,
    name: "AI Consultancy",
  },
  "/websites": {
    title: `Website Plans & Fixed-Price Packages | ${SITE_NAME}`,
    description: `Managed website plans from ${WEBSITE_PLAN_STARTING_PRICE} a month, or a fixed-price five-page site from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}. Hosting, SSL, SEO and a contact form included.`,
    name: "Websites",
  },
  "/applications": {
    title: `AI Assistants, Web & Desktop Apps | ${SITE_NAME}`,
    description:
      "AI assistants on your own documents, plus web and desktop applications built with Java, Spring Boot and React. Fixed quote after a free scoping call.",
    name: "Applications",
  },
  "/solutions": {
    title: `Business & Charity Digital Solutions | ${SITE_NAME}`,
    description:
      "Practical digital solutions for businesses, trades, charities and clubs: faster enquiries, joined-up records and less repeat admin.",
    name: "Solutions",
  },
  "/portfolio": {
    title: `Portfolio: Software Demonstrations | ${SITE_NAME}`,
    description:
      "Working examples from ClaireTech: a support request portal, a SWAPI data explorer and this responsive React website, with live demo links.",
    name: "Portfolio",
  },
  "/about": {
    title: `About Us: Careful, Clear Software Delivery | ${SITE_NAME}`,
    description:
      "ClaireTech is an AI-focused software consultancy in Manchester. We build websites and applications, and help clients build their own.",
    name: "About",
  },
  "/faqs": {
    title: `FAQs: AI Consultancy, Websites & Pricing | ${SITE_NAME}`,
    description: `Answers on ${HOURLY_RATE}-an-hour AI consultancy, website plans, the AI Pilot, UK GDPR and data privacy, ownership and ongoing support.`,
    name: "FAQs",
  },
  "/contact": {
    title: `Contact Us: Discuss Your Project | ${SITE_NAME}`,
    description:
      "Tell us what you want to build or fix. Send an enquiry about AI consultancy, a website or an application and get a clear first step and price.",
    name: "Contact",
  },
  "/ai-consultancy-cost": {
    title: `How Much Does AI Consultancy Cost in the UK? | ${SITE_NAME}`,
    description: `Typical UK AI consultant rates in 2026, the three ways consultancy is priced, and what to check before you hire. Our prices are shown up front.`,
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

export const canonicalFor = (path) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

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
  image: SOCIAL_IMAGE,
  email: SITE_EMAIL,
  description:
    "AI-focused software consultancy building websites and applications, and helping clients build their own.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manchester",
    addressCountry: "GB",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  currenciesAccepted: "GBP",
  knowsAbout: [
    "AI consultancy",
    "Website design",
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
  description:
    "A 90-minute session and written plan for businesses unsure where to start with AI.",
  price: numericPrice(READINESS_REVIEW_PRICE),
  priceCurrency: "GBP",
};

const consultancyService = {
  "@type": "Service",
  "@id": `${SITE_URL}/ai-consultancy#service`,
  name: "AI consultancy",
  serviceType: "AI consultancy",
  description:
    "One-to-one sessions with a developer to plan, build, host and fix your own AI-driven website or web application.",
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
  serviceType: "Website design",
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
  "/portfolio": "CollectionPage",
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
    primaryImageOfPage: { "@type": "ImageObject", url: SOCIAL_IMAGE },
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
