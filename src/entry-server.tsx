import { renderToString } from "react-dom/server";
import App from "./App.tsx";
import { RouterProvider } from "./routing/Router.tsx";
import {
  BING_SITE_VERIFICATION,
  buildJsonLd,
  buildLlmsTxt,
  canonicalFor,
  getRouteSeo,
  GOOGLE_SITE_VERIFICATION,
  LCP_IMAGES,
  SITE_NAME,
  SOCIAL_IMAGE,
  seoPaths,
} from "./seo/seo.ts";

// Runs in Node during `npm run build` (see scripts/prerender.mjs).
export { buildLlmsTxt, canonicalFor, seoPaths };

export const renderApp = (path: string) =>
  renderToString(
    <RouterProvider initialPath={path}>
      <App />
    </RouterProvider>,
  );

const escapeAttribute = (value: unknown) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// "<" is escaped so the JSON can never close the script tag early.
const serialiseJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

const fallbackSeo = {
  title: `${SITE_NAME} | AI automation, software & websites`,
  description: "AI automation, custom software and websites from ClaireTech, Manchester.",
};

// The two fonts the first screen needs, fetched early so the text does not
// change font as it loads. The build passes in their hashed file names.
const fontPreloads = (fonts: readonly string[]) =>
  fonts.map(
    (href) =>
      `<link rel="preload" as="font" type="font/woff2" href="${escapeAttribute(href)}" crossorigin>`,
  );

// Everything that goes in <head> for one page, as an HTML string.
export const buildHead = (path: string, { fonts = [] }: { fonts?: readonly string[] } = {}) => {
  const seo = getRouteSeo(path);

  // The app shell is only served for addresses that do not exist (404). Keep
  // those out of search results and do not give them a canonical address.
  if (!seo) {
    return [
      `<title>${escapeAttribute(fallbackSeo.title)}</title>`,
      `<meta name="description" content="${escapeAttribute(fallbackSeo.description)}">`,
      `<meta name="robots" content="noindex, follow">`,
      ...fontPreloads(fonts),
    ].join("\n    ");
  }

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
    `<meta property="og:image" content="${SOCIAL_IMAGE.url}">`,
    `<meta property="og:image:width" content="${SOCIAL_IMAGE.width}">`,
    `<meta property="og:image:height" content="${SOCIAL_IMAGE.height}">`,
    `<meta property="og:image:alt" content="${escapeAttribute(SOCIAL_IMAGE.alt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${SOCIAL_IMAGE.url}">`,
  ];

  if (LCP_IMAGES[path]) {
    lines.push(`<link rel="preload" as="image" href="${LCP_IMAGES[path]}" fetchpriority="high">`);
  }

  lines.push(...fontPreloads(fonts));

  if (GOOGLE_SITE_VERIFICATION) {
    lines.push(
      `<meta name="google-site-verification" content="${escapeAttribute(GOOGLE_SITE_VERIFICATION)}">`,
    );
  }

  if (BING_SITE_VERIFICATION) {
    lines.push(`<meta name="msvalidate.01" content="${escapeAttribute(BING_SITE_VERIFICATION)}">`);
  }

  if (jsonLd) {
    lines.push(`<script type="application/ld+json">${serialiseJsonLd(jsonLd)}</script>`);
  }

  return lines.join("\n    ");
};
