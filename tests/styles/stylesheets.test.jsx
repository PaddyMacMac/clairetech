import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const directory = resolve("src/styles");
const sheets = readdirSync(directory)
  .filter((name) => name.endsWith(".css"))
  .map((name) => [name, readFileSync(resolve(directory, name), "utf8")]);

// Selectors are everything before a "{", without comments, url() values and
// the values inside declaration blocks.
const selectorsIn = (css) =>
  [
    ...css
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/url\([^)]*\)/g, "")
      .matchAll(/([^{}]+)\{/g),
  ]
    .map(([, selector]) => selector.trim())
    .filter((selector) => !selector.startsWith("@") && !/^[\d.]+%$|^(from|to)$/.test(selector));

describe("Stylesheets", () => {
  it.each(sheets)("%s styles reusable classes, not individual page sections", (_, css) => {
    const idSelectors = selectorsIn(css).filter(
      (selector) => /#[a-z]/i.test(selector) && !selector.includes("#fab-root"),
    );
    expect(idSelectors).toEqual([]);
  });

  it("limits !important to switching animation off and reaching the chat widget", () => {
    const allowed = { "base.css": 2, "layout.css": 1, "components.css": 0, "pages.css": 0 };
    for (const [name, css] of sheets) {
      const uses = css.replace(/\/\*[\s\S]*?\*\//g, "").match(/!important/g) ?? [];
      expect(uses.length, name).toBeLessThanOrEqual(allowed[name]);
    }
  });

  it("loads the four stylesheets in order", () => {
    expect(sheets.map(([name]) => name).sort()).toEqual([
      "base.css",
      "components.css",
      "layout.css",
      "pages.css",
    ]);
  });

  it("keeps the Contact CTA gradient available in the mobile menu", () => {
    const css = readFileSync(resolve(directory, "layout.css"), "utf8");
    const desktopRules = css.slice(css.indexOf("@media (min-width: 1230px)"));
    const mobileRules = css.slice(0, css.indexOf("@media (min-width: 1230px)"));
    expect(mobileRules).toContain(".nav-link.nav-link-cta {");
    expect(mobileRules).toContain("background: var(--primary-gloss), var(--neon)");
    expect(desktopRules).not.toContain("background: var(--primary-gloss), var(--neon)");
  });

  it("uses the purple accent for price amounts only within marked pricing sections", () => {
    const css = readFileSync(resolve(directory, "components.css"), "utf8");
    const rule = css.match(
      /\.price-accent \.price-amount,\s*\.price-accent \.price-highlight\s*\{([^}]+)\}/,
    )?.[1];
    expect(rule).toContain("color: var(--accent)");
  });

  it("centers the managed website plan heading and description", () => {
    const css = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(css).toContain(".managed-plan-heading {\n  text-align: center;\n}");
    expect(css).toContain(".managed-plan-heading .heading-lines {\n  justify-content: center;\n}");
  });

  it("lays out the three homepage questions without an orphaned fourth column", () => {
    const css = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(css).toMatch(
      /@media \(min-width: 576px\)\s*\{\s*\.home-faq\s*\{\s*grid-template-columns: repeat\(2, 1fr\);/,
    );
    expect(css).toMatch(
      /@media \(min-width: 1200px\)\s*\{\s*\.home-faq\s*\{\s*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/,
    );
  });

  it("uses a reduced-motion-safe circuit sweep instead of lightning on page heroes", () => {
    const css = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(css).not.toContain("lightning");
    expect(css).toContain(".page-hero-with-scene::before");
    expect(css).toContain("@keyframes hero-circuit-sweep");
    expect(css).toContain("infinite alternate");
    expect(css).toContain("background-size:\n    100% 100%,\n    220% 100%;");
    expect(css).toContain("-110% 0");
    expect(css).toContain("110% 0");
    expect(css).toContain("opacity: 0.82;");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("keeps the home video visible behind the image and copy at small widths", () => {
    const layout = readFileSync(resolve(directory, "layout.css"), "utf8");
    const pages = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(layout).toMatch(/\.smoke-film\s*\{[^}]*z-index: 0;/s);
    expect(layout).toMatch(/\.home-hero \.hero-scene img\s*\{[^}]*opacity: 0\.62;/);
    expect(layout).toMatch(/\.home-hero \.hero-scene img\s*\{\s*opacity: 0\.5;/);
    expect(layout).toMatch(/\.smoke-film video\.is-ready\s*\{\s*opacity: 0\.94;/);
    expect(pages).toContain(".home-hero .hero-copy-panel");
    expect(pages).not.toContain(".home-hero .hero-scene img");
  });

  it("keeps the managed website plan description on one line on wide screens", () => {
    const css = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(css).toMatch(
      /@media \(min-width: 1200px\)\s*\{\s*\.managed-plan-heading \.section-heading p\s*\{\s*max-width: none;\s*white-space: nowrap;/,
    );
  });
});

it("shares information and approval pill colours in both themes", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const shared = css.match(/\.enquiry-tags li,\s*\.enquiry-status\s*\{([^}]+)\}/)?.[1];
  expect(shared).toContain("background: var(--demo-tint)");
  expect(shared).toContain("border: 1px solid var(--tone-border)");
  expect(shared).toContain("color: var(--ink-strong)");
  expect(shared).toContain("overflow-wrap: anywhere");
});

it("shares the area selector toolbar style across the enquiry tabs", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const pages = readFileSync(resolve(directory, "pages.css"), "utf8");
  const tab = css.match(/\.demo-tab\s*\{([^}]+)\}/)?.[1];
  const panel = css.match(/\.demo-tab-panel\s*\{([^}]+)\}/)?.[1];
  expect(tab).toContain("text-align: center");
  expect(panel).toContain("border: 0");
  expect(panel).toContain("background: var(--surface)");
  expect(pages).toContain(".option-toolbar button");
  expect(pages).toContain(
    '.option-toolbar button:is(:hover, [aria-pressed="true"], [aria-selected="true"])',
  );
  expect(pages).toContain('.enquiry-demo [data-tone="violet"]');
  expect(pages).toContain('.enquiry-demo [data-tone="cyan"]');
  expect(pages).toContain('.enquiry-demo [data-tone="pink"]');
  expect(pages).toMatch(
    /\.option-toolbar\s*\{[^}]*padding: 12px;[^}]*background: var\(--surface-soft\);/s,
  );
  expect(pages).toContain(".enquiry-demo .option-toolbar {\n  background: var(--surface);");
  expect(css).not.toContain("--demo-selected-fill");
});

it("keeps unselected enquiry tabs neutral across all scenarios", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const pages = readFileSync(resolve(directory, "pages.css"), "utf8");
  const tab = css.match(/\.demo-tab\s*\{([^}]+)\}/)?.[1];
  expect(tab).toContain("text-align: center");
  expect(css).not.toContain(".demo-tab .icon");
  expect(pages).toContain(
    '.enquiry-demo .demo-tab[aria-selected="true"] {\n  background: var(--tone-to);',
  );
  expect(css).toContain("--demo-card: var(--tone-to);");
});

it("colors enquiry workflow cards from the selected tab tone", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-connector\s*\{\s*--accent: var\(--demo-accent\);/,
  );
  expect(css).toContain("--demo-accent: var(--tone-ink);");
  expect(css).toContain("--demo-card: var(--tone-to);");
  expect(css).toContain("border: 1px solid var(--tone-border);");
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-node > \.icon\s*\{\s*color: var\(--tone-ink\);/,
  );
  expect(css).toMatch(/\.enquiry-demo \.workflow-circuit-label\s*\{\s*color: var\(--tone-ink\);/);
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-node strong\s*\{\s*color: var\(--ink-strong\);/,
  );
  expect(css).toContain(
    "--workflow-flash-strong: color-mix(in srgb, var(--tone-ink) 62%, transparent);",
  );
  expect(css).toContain("var(--workflow-flash-strong, #b9faff9e) 50%");
  expect(css).not.toContain("color-mix(in srgb, var(--demo-accent) 15%, transparent)");
});

it("uses the Areas page typography in enquiry tabs and workflow panels", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const pages = readFileSync(resolve(directory, "pages.css"), "utf8");
  expect(pages).toMatch(
    /\.option-toolbar button,[\s\S]*?font-size: 0\.875rem;[\s\S]*?font-weight: 650;/,
  );
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-label\s*\{[^}]*font-size: 0\.875rem;[^}]*font-weight: 700;/s,
  );
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-node strong\s*\{[^}]*font-size: 1rem;[^}]*font-weight: 400;/s,
  );
  expect(css).toMatch(
    /\.enquiry-quote\s*\{[^}]*font-size: 1rem;[^}]*font-weight: 400;[^}]*line-height: 1\.6;/s,
  );
  expect(css).toMatch(
    /\.enquiry-tags li,\s*\.enquiry-status\s*\{[^}]*font-size: 0\.875rem;[^}]*font-weight: 650;/s,
  );
});

it("covers the hero with ink and anchors it at the top on stacked layouts", () => {
  const css = readFileSync(resolve(directory, "layout.css"), "utf8");
  expect(css).toMatch(/\.smoke-film\s*\{[^}]*inset: 0;/);
  expect(css).toMatch(
    /\.smoke-film video\s*\{[^}]*width: 100%;[^}]*height: 100%;[^}]*object-fit: cover;/,
  );
  expect(css).toMatch(/\.smoke-film video\s*\{\s*object-position: 44% top;/);
  expect(css).not.toMatch(/\.smoke-film(?: video)?\s*\{[^}]*(?:mask-image|translateX|top: auto)/);
});

it("keeps the second ticker out of mobile and tablet layouts", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  expect(css).toMatch(
    /@media \(max-width: 1229\.98px\), \(hover: none\) and \(pointer: coarse\)\s*\{\s*\.ticker-row-skills\s*\{\s*display: none;/,
  );
});

it("covers the hero with ink and anchors it at the top on stacked layouts", () => {
  const css = readFileSync(resolve(directory, "layout.css"), "utf8");
  expect(css).toMatch(/\.smoke-film\s*\{[^}]*inset: 0;/);
  expect(css).toMatch(
    /\.smoke-film video\s*\{[^}]*width: 100%;[^}]*height: 100%;[^}]*object-fit: cover;/,
  );
  expect(css).toMatch(/\.smoke-film video\s*\{\s*object-position: 44% top;/);
  expect(css).not.toMatch(/\.smoke-film(?: video)?\s*\{[^}]*(?:mask-image|translateX|top: auto)/);
});
