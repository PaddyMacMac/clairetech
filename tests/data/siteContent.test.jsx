import { describe, expect, it } from "vitest";
import { HOURLY_RATE, faqItems, navigation, offerings } from "../../src/data/siteContent.jsx";
import {
  applicationPackages,
  fixedPriceWebsitePackages,
  specialistServices,
  websitePlans,
} from "../../src/data/packages.jsx";

describe("offerings", () => {
  it("leads with AI and automation, then software and websites", () => {
    expect(offerings.map(({ id }) => id)).toEqual(["consultancy", "applications", "websites"]);
  });

  it("states the hourly consultancy rate", () => {
    expect(HOURLY_RATE).toBe("£65");
    expect(offerings[0].price).toBe(HOURLY_RATE);
  });

  it("orders the services menu to match the offerings", () => {
    expect(navigation.slice(0, 3).map(([path]) => path)).toEqual([
      "/ai-consultancy",
      "/applications",
      "/websites",
    ]);
  });
});

describe("packages", () => {
  it("offers three website plans with exactly one highlighted", () => {
    expect(websitePlans).toHaveLength(3);
    expect(websitePlans.filter(({ featured }) => featured)).toHaveLength(1);
  });

  it("offers three one-off website builds", () => {
    expect(fixedPriceWebsitePackages).toHaveLength(3);
  });

  it("leads software with automation, an AI pilot and a web application", () => {
    expect(applicationPackages.map(({ id }) => id)).toEqual(["automation", "pilot", "web-app"]);
  });

  it("gives every package and service a unique enquiry id", () => {
    const ids = [...websitePlans, ...fixedPriceWebsitePackages, ...applicationPackages]
      .map(({ id }) => id)
      .concat(specialistServices.map(({ id }) => id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("pricing copy", () => {
  it("answers the VAT question in the FAQs", () => {
    expect(faqItems.some(([question]) => /VAT/.test(question))).toBe(true);
  });

  it("answers the AI-built app review question in the FAQs", () => {
    expect(faqItems.some(([question]) => /built an app with AI/.test(question))).toBe(true);
  });
});
