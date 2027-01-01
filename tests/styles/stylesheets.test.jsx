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

it("gives the selected enquiry tab and panel a subtle fill with no divider", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const tab = css.match(/\.demo-tab\s*\{([^}]+)\}/)?.[1];
  const panel = css.match(/\.demo-tab-panel\s*\{([^}]+)\}/)?.[1];
  const selectedTab = css.match(/\.demo-tab\[aria-selected="true"\]\s*\{([^}]+)\}/)?.[1];
  const demo = css.match(/\.enquiry-demo\s*\{([^}]+)\}/)?.[1];
  expect(demo).toContain("--demo-outline: var(--line)");
  expect(demo).toContain("--demo-tab-fill: var(--surface)");
  expect(demo).toContain("--demo-selected-fill: var(--tint)");
  expect(demo).toContain("--tab-gap-third: 2px");
  expect(tab).toContain("border: 1px solid var(--demo-outline)");
  expect(tab).toContain("border-bottom: 0");
  expect(panel).toContain("border: 1px solid var(--demo-outline)");
  expect(panel).toContain("border-top: 0");
  expect(panel).toContain("background: var(--demo-selected-fill)");
  expect(selectedTab).toContain("background: var(--demo-selected-fill)");
  expect(selectedTab).toContain("border-color: var(--demo-outline)");
  expect(selectedTab).toContain("border-bottom: 0");
  expect(css).toMatch(/\.demo-tabs::after\s*\{[^}]*mask-image: linear-gradient\(/s);
  for (const index of [1, 2, 3]) {
    expect(css).toContain(
      `.enquiry-demo:has(.demo-tab:nth-child(${index})[aria-selected="true"]) .demo-tabs`,
    );
  }
  expect(css).not.toContain('.demo-tab[aria-selected="true"]::before');
  expect(css).not.toContain('.demo-tab[aria-selected="true"]::after');
});

it("keeps unselected enquiry tabs neutral across all scenarios", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  const tab = css.match(/\.demo-tab\s*\{([^}]+)\}/)?.[1];
  const icon = css.match(/\.demo-tab \.icon\s*\{([^}]+)\}/)?.[1];
  expect(tab).toContain("background: var(--demo-tab-fill)");
  expect(tab).toContain("border: 1px solid var(--demo-outline)");
  expect(tab).toContain("border-bottom: 0");
  expect(tab).toContain("flex-direction: row");
  expect(tab).toContain("align-items: center");
  expect(tab).toContain("border-radius: 12px 12px 0 0");
  expect(tab).toContain("color: var(--button-ink)");
  expect(css).not.toContain('.demo-tab[aria-selected="true"] .icon');
  expect(icon).toContain("background: var(--neon)");
  expect(icon).toContain("color: white");
  const wrapper = css.match(/\.enquiry-demo\s*\{([^}]+)\}/)?.[1];
  expect(wrapper).not.toMatch(/(?:border|background|box-shadow)\s*:/);
  expect(css).not.toContain(".demo-tab[data-tone=");
});

it("uses the VectorBase button gradient and clear cyan icons on workflow cards", () => {
  const css = readFileSync(resolve(directory, "components.css"), "utf8");
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-connector\s*\{\s*--accent: var\(--demo-accent\);/,
  );
  expect(css).toMatch(/--demo-card: var\(--primary-gloss\), var\(--neon\);/);
  expect(css).toContain("--demo-accent: light-dark(#06647b, #67e8f9)");
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-node > \.icon\s*\{[^}]*background: var\(--demo-tint\);/s,
  );
  expect(css).toMatch(
    /\.enquiry-demo \.workflow-circuit-node > \.icon\s*\{[^}]*color: var\(--demo-accent\);/s,
  );
  expect(css).toMatch(/\.enquiry-demo \.workflow-circuit-label\s*\{\s*color: white;/);
  expect(css).toMatch(/\.enquiry-demo \.workflow-circuit-node strong\s*\{\s*color: white;/);
  expect(css).toContain("#b9faff9e 50%");
  expect(css).not.toContain("color-mix(in srgb, var(--demo-accent) 15%, transparent)");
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
