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

  it("uses a reduced-motion-safe circuit sweep instead of lightning on page heroes", () => {
    const css = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(css).not.toContain("lightning");
    expect(css).toContain(".page-hero .hero-scene::before");
    expect(css).toContain("@keyframes hero-circuit-sweep");
    expect(css).toContain("infinite alternate");
    expect(css).toContain("opacity: 1;");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("keeps the home video visible behind the image and copy at small widths", () => {
    const layout = readFileSync(resolve(directory, "layout.css"), "utf8");
    const pages = readFileSync(resolve(directory, "pages.css"), "utf8");
    expect(layout).toMatch(/\.smoke-film\s*\{[^}]*z-index: 0;/s);
    expect(layout).toMatch(/\.home-hero \.hero-scene img\s*\{[^}]*opacity: 0\.62;/);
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
  expect(shared).toContain("color: var(--ink-strong)");
  expect(shared).toContain("overflow-wrap: anywhere");
});

it("joins the selected enquiry tab to its panel and retains the flash", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const join = css.match(
    /\.demo-tab\[aria-selected="true"\],\s*\.demo-tab-panel\s*\{([^}]+)\}/,
  )?.[1];
  expect(join).toContain("background: var(--demo-fill)");
  expect(css).toMatch(
    /\.button-primary,\s*\.demo-tab\[aria-selected="true"\]::before\s*\{\s*background: var\(--primary-gloss\), var\(--neon\);/,
  );
  expect(css).toContain("@media (prefers-reduced-motion: no-preference)");
  expect(join).toContain("border: 0;");
  expect(css).toMatch(
    /\.demo-tab\[aria-selected="true"\]::after\s*\{[^}]*animation: workflow-panel-flash/,
  );
});

it("keeps unselected enquiry tabs neutral across all scenarios", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const tab = css.match(/\.demo-tab\s*\{([^}]+)\}/)?.[1];
  expect(tab).toContain("background: var(--outline-background)");
  expect(tab).toContain("border: 1px solid transparent");
  expect(tab).toContain("border-bottom: 0");
  expect(tab).toContain("border-radius: 12px 12px 0 0");
  expect(tab).toContain("color: var(--button-ink)");
  const wrapper = css.match(/\.enquiry-demo\s*\{([^}]+)\}/)?.[1];
  expect(wrapper).not.toMatch(/(?:border|background|box-shadow)\s*:/);
  expect(css).not.toContain(".demo-tab[data-tone=");
});

it("keeps the workflow cards distinct from the continuous gradient", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  expect(css).toMatch(/\.demo-tab-panel\s*\{[^}]*background-image:[^}]*var\(--demo-fill\)/);
  for (const [i, tone] of ["cyan", "violet", "pink"].entries()) {
    const selector = ".workflow-circuit-steps > li:nth-child(" + (i + 1) + ")";
    expect(
      css
        .split(selector + " {")
        .pop()
        .split("}")[0],
    ).toContain("--demo-colour: var(--brand-" + tone + ")");
  }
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
