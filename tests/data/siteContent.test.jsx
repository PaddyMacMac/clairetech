import { describe, expect, it } from "vitest";
import {
  HOURLY_RATE,
  VAT_NOTE,
  faqItems,
  offerings,
} from "../../src/data/siteContent.jsx";
import {
  applicationPackages,
  websitePlans,
} from "../../src/data/packages.jsx";

describe("offerings", () => {
  it("leads with AI consultancy, then websites and applications", () => {
    expect(offerings.map(({ id }) => id)).toEqual([
      "consultancy",
      "websites",
      "applications",
    ]);
  });

  it("states the hourly consultancy rate", () => {
    expect(HOURLY_RATE).toBe("£40");
    expect(offerings[0].price).toBe(HOURLY_RATE);
  });
});

describe("packages", () => {
  it("offers three website plans with exactly one highlighted", () => {
    expect(websitePlans).toHaveLength(3);
    expect(websitePlans.filter(({ featured }) => featured)).toHaveLength(1);
  });

  it("offers an AI pilot plus web and desktop applications", () => {
    expect(applicationPackages.map(({ id }) => id)).toEqual([
      "pilot",
      "web-app",
      "desktop-app",
    ]);
  });
});

describe("pricing copy", () => {
  it("says prices carry no VAT and answers the question in the FAQs", () => {
    expect(VAT_NOTE).toMatch(/No VAT/);
    expect(faqItems.some(([question]) => /VAT/.test(question))).toBe(true);
  });
});
