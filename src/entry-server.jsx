import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { RouterProvider } from "./routing/Router.jsx";
import {
  BING_SITE_VERIFICATION,
  buildJsonLd,
  canonicalFor,
  getRouteSeo,
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SOCIAL_IMAGE,
  SOCIAL_IMAGE_ALT,
  seoPaths,
} from "./data/seo.jsx";

// Runs in Node during `npm run build` (see scripts/prerender.mjs).
export { seoPaths };

export const renderApp = (path) =>
  renderToString(
    <RouterProvider initialPath={path}>
      <App />
    </RouterProvider>,
  );

const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// "<" is escaped so the JSON can never close the script tag early.
const serialiseJsonLd = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const fallbackSeo = {
  title: `${SITE_NAME} | AI consultancy, websites & applications`,
  description:
    "AI consultancy, websites and custom applications from ClaireTech, Manchester.",
};

// Everything that goes in <head> for one page, as an HTML string.
export const buildHead = (path) => {
  const known = Boolean(getRouteSeo(path));

  // The app shell is only served for addresses that do not exist (404). Keep
  // those out of search results and do not give them a canonical address.
  if (!known) {
    return [
      `<title>${escapeAttribute(fallbackSeo.title)}</title>`,
      `<meta name="description" content="${escapeAttribute(fallbackSeo.description)}">`,
      `<meta name="robots" content="noindex, follow">`,
    ].join("\n    ");
  }

  const seo = getRouteSeo(path);
  const canonical = canonicalFor(path);
  const title = escapeAttribute(seo.title);
  const description = escapeAttribute(seo.description);
  const jsonLd = buildJsonLd(path);
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="en-GB" href="${canonical}">`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:locale" content="en_GB">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${SOCIAL_IMAGE}">`,
    `<meta property="og:image:type" content="image/jpeg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${escapeAttribute(SOCIAL_IMAGE_ALT)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${SOCIAL_IMAGE}">`,
    `<meta name="twitter:image:alt" content="${escapeAttribute(SOCIAL_IMAGE_ALT)}">`,
  ];

  if (GOOGLE_SITE_VERIFICATION) {
    lines.push(
      `<meta name="google-site-verification" content="${escapeAttribute(GOOGLE_SITE_VERIFICATION)}">`,
    );
  }

  if (BING_SITE_VERIFICATION) {
    lines.push(
      `<meta name="msvalidate.01" content="${escapeAttribute(BING_SITE_VERIFICATION)}">`,
    );
  }

  if (jsonLd) {
    lines.push(
      `<script type="application/ld+json">${serialiseJsonLd(jsonLd)}</script>`,
    );
  }

  return lines.join("\n    ");
};
