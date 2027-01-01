import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { faqItems, navigation } from "../../src/shared/siteContent.ts";
import { buildJsonLd, buildLlmsTxt, canonicalFor, seoPaths, seoRoutes } from "../../src/seo/seo.ts";
import { buildHead, renderApp } from "../../src/entry-server.tsx";

describe("SEO metadata", () => {
  it("covers every page in the navigation", () => {
    for (const [path] of navigation) {
      expect(seoRoutes[path], `${path} has no SEO entry`).toBeDefined();
    }
  });

  it("never describes the audience as small in search text or structured data", () => {
    const text = [
      buildLlmsTxt(),
      ...seoPaths.map((path) => JSON.stringify([seoRoutes[path], buildJsonLd(path)])),
    ].join("\n");
    expect(text).not.toMatch(/\bsmall\b|\bSMEs?\b/i);
  });

  it("keeps titles and descriptions a length Google will show", () => {
    for (const path of seoPaths) {
      const { title, description } = seoRoutes[path];

      expect(title.length, `${path} title`).toBeLessThanOrEqual(60);
      expect(description.length, `${path} description`).toBeGreaterThanOrEqual(70);
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160);
    }
  });

  it("gives every page a unique title and description", () => {
    const titles = seoPaths.map((path) => seoRoutes[path].title);
    const descriptions = seoPaths.map((path) => seoRoutes[path].description);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("builds canonical addresses without a trailing slash, except home", () => {
    expect(canonicalFor("/")).toBe("https://clairetech.uk/");
    expect(canonicalFor("/websites")).toBe("https://clairetech.uk/websites");
  });

  it("targets Manchester in the home and service page titles", () => {
    for (const path of ["/", "/ai-consultancy", "/applications", "/websites"]) {
      expect(seoRoutes[path].title, path).toMatch(/Manchester/);
    }
    expect(seoRoutes["/manchester"].title).toMatch(/Greater Manchester & the North/);
  });

  it("preloads the two fonts the first screen needs", () => {
    const fonts = ["/assets/dm-sans-latin.woff2", "/assets/space-grotesk-latin.woff2"];
    for (const path of ["/", "/websites", "/missing"]) {
      const head = buildHead(path, { fonts });
      for (const font of fonts) {
        expect(head, path).toContain(
          `<link rel="preload" as="font" type="font/woff2" href="${font}" crossorigin>`,
        );
      }
    }
    expect(buildHead("/")).not.toContain('as="font"');
  });

  it("keeps Manchester and the services in the home page title and description", () => {
    const { title, description } = seoRoutes["/"];

    expect(title).toMatch(/AI/);
    expect(description).toMatch(/Manchester/);
    expect(description).toMatch(/Greater Manchester/);
  });

  it("does not repeat personal experience claims in search results", () => {
    for (const path of seoPaths) {
      expect(JSON.stringify(seoRoutes[path])).not.toMatch(/15\+? years|first[- ]class/i);
    }
  });

  it("describes the current software demos accurately", () => {
    expect(seoRoutes["/examples"].description).toContain("AI product search");
    expect(seoRoutes["/examples"].description).not.toContain("AI website assistant");
  });

  it("preloads the picture beside the home page headline", () => {
    expect(buildHead("/")).toContain(
      '<link rel="preload" as="image" href="/assets/img/heroes/solutions.webp" fetchpriority="high">',
    );
    expect(buildHead("/websites")).not.toContain('rel="preload"');
  });

  it("only references local image and media files that exist", () => {
    for (const path of seoPaths) {
      const markup = `${buildHead(path)}${renderApp(path)}${JSON.stringify(buildJsonLd(path))}`;
      const assets = markup.match(
        /\/assets\/(?:img|motion)\/[\w./-]+\.(?:png|jpe?g|svg|webp|mp4)/g,
      );
      for (const asset of assets ?? []) {
        expect(existsSync(resolve("public", `.${asset}`)), `${path}: ${asset}`).toBe(true);
      }
      expect(buildHead(path)).toContain('<meta name="twitter:card" content="summary_large_image">');
      expect(buildHead(path)).toContain(
        '<meta property="og:image" content="https://clairetech.uk/assets/img/og-image.jpg">',
      );
    }
  });

  it("loads no fonts from Google or other third parties", () => {
    const template = readFileSync(resolve("index.html"), "utf8");
    const entry = readFileSync(resolve("src/main.tsx"), "utf8");

    expect(template).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
    expect(entry).toContain('import "@fontsource-variable/dm-sans";');
    expect(entry).toContain('import "@fontsource-variable/space-grotesk";');
  });

  it("references existing icons in the HTML template", () => {
    const template = readFileSync(resolve("index.html"), "utf8");
    const icons = template.match(/\/assets\/img\/[\w./-]+\.(?:png|svg)/g);

    expect(icons).not.toBeNull();
    for (const icon of icons) {
      expect(existsSync(resolve("public", `.${icon}`)), icon).toBe(true);
    }
  });

  it("uses an existing image on unknown pages", () => {
    const markup = renderApp("/unknown-page");
    const asset = "/assets/img/heroes/not-found.svg";
    expect(markup).toContain(asset);
    expect(existsSync(resolve("public", `.${asset}`))).toBe(true);
  });
});

describe("structured data", () => {
  it("is valid JSON for every page and has a business entity", () => {
    for (const path of seoPaths) {
      const data = JSON.parse(JSON.stringify(buildJsonLd(path)));
      const types = data["@graph"].map((node) => node["@type"]);

      expect(types).toContain("ProfessionalService");
      expect(types).toContain("WebSite");
    }
  });

  it("lists every FAQ on the FAQ page", () => {
    const page = buildJsonLd("/faqs")["@graph"].find((node) => node["@type"] === "FAQPage");

    expect(page.mainEntity).toHaveLength(faqItems.length);
  });

  it("prices the consultancy per hour in GBP", () => {
    const service = buildJsonLd("/ai-consultancy")["@graph"].find(
      (node) => node["@type"] === "Service",
    );

    const hourly = service.offers.find((offer) => offer.priceSpecification);

    expect(hourly.priceSpecification).toMatchObject({
      price: "65",
      priceCurrency: "GBP",
      unitCode: "HUR",
    });
  });

  it("lists every Greater Manchester borough and northern region served", () => {
    const business = buildJsonLd("/manchester")["@graph"].find(
      (node) => node["@type"] === "ProfessionalService",
    );
    const areas = business.areaServed.map(({ name }) => name);

    expect(areas).toEqual(
      expect.arrayContaining([
        "Salford",
        "Trafford",
        "Stockport",
        "Tameside",
        "Oldham",
        "Rochdale",
        "Bury",
        "Bolton",
        "Wigan",
        "Yorkshire and the Humber",
        "North East England",
        "United Kingdom",
      ]),
    );
    expect(new Set(areas).size).toBe(areas.length);
    expect(business).not.toHaveProperty("sameAs");
  });

  it("offers each service in Greater Manchester, the North and the UK", () => {
    for (const path of ["/ai-consultancy", "/applications", "/websites"]) {
      const service = buildJsonLd(path)["@graph"].find((node) => node["@type"] === "Service");
      expect(service.areaServed.map(({ name }) => name)).toEqual([
        "Greater Manchester",
        "North West England",
        "Yorkshire and the Humber",
        "North East England",
        "United Kingdom",
      ]);
    }
  });

  it("lists the Manchester and North West areas served", () => {
    const business = buildJsonLd("/")["@graph"].find(
      (node) => node["@type"] === "ProfessionalService",
    );
    const areas = business.areaServed.map(({ name }) => name);

    expect(areas).toEqual(
      expect.arrayContaining(["Manchester", "Greater Manchester", "North West England"]),
    );
  });

  it("returns nothing for unknown pages", () => {
    expect(buildJsonLd("/nope")).toBeNull();
  });
});

describe("llms.txt", () => {
  const text = buildLlmsTxt();

  it("introduces the business, where it works and how to reach it", () => {
    expect(text.startsWith("# ClaireTech.uk\n\n> ClaireTech is a Manchester studio")).toBe(true);
    expect(text).toContain("Greater Manchester: Manchester, Salford, Trafford");
    expect(text).toContain("- Yorkshire and the Humber: ");
    expect(text).toContain("info@clairetech.uk");
  });

  it("states the published prices and links every page", () => {
    expect(text).toContain("AI consultancy: £65 an hour. AI Readiness Review: £295, fixed price");
    expect(text).toContain("Website Essentials £29 a month");
    for (const path of seoPaths) {
      expect(text).toContain(`](${canonicalFor(path)}): ${seoRoutes[path].description}`);
    }
  });
});

it.each(seoPaths)(
  "keeps the ink layer on the homepage only and preserves the hero image on %s",
  (path) => {
    const page = new DOMParser().parseFromString(renderApp(path), "text/html");
    const hero = page.querySelector(".home-hero, .page-hero");
    expect(hero.querySelectorAll(".hero-atmosphere")).toHaveLength(path === "/" ? 1 : 0);
    expect(hero.querySelector(".hero-scene img")).not.toBeNull();
    expect(hero.querySelector("h1").textContent.trim()).not.toBe("");
  },
);
