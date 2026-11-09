import { describe, expect, it } from "vitest";
import { getPageForPath } from "../../src/routing/pageRegistry.jsx";

describe("getPageForPath", () => {
  it.each([
    ["/", "HomePage", "Websites and Java web apps"],
    ["/services", "ServicesPage", "Services"],
    ["/portfolio", "PortfolioPage", "Portfolio"],
    ["/about", "AboutPage", "About"],
    ["/contact", "ContactPage", "Contact"],
    ["/faqs", "FaqPage", "Frequently asked questions"],
  ])("returns the page and metadata for %s", (path, componentName, title) => {
    const page = getPageForPath(path);

    expect(page.component.name).toBe(componentName);
    expect(page.title).toBe(title);
    expect(page.description).toBeTruthy();
  });

  it("returns the not-found page for an unknown path", () => {
    const page = getPageForPath("/not-a-page");

    expect(page.component.name).toBe("NotFoundPage");
    expect(page.title).toBe("Page not found");
  });
});
