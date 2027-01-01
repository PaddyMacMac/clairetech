import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  HOURLY_RATE,
  faqItems,
  navigation,
  offerings,
  otherNavigation,
  serviceNavigation,
} from "../../src/shared/siteContent.ts";
import {
  applicationPackages,
  fixedPriceWebsitePackages,
  specialistServices,
  websitePlans,
} from "../../src/features/services/packages.ts";

describe("offerings", () => {
  it("leads with AI and automation, then software and websites", () => {
    expect(offerings.map(({ id }) => id)).toEqual(["consultancy", "applications", "websites"]);
  });

  it("states the hourly consultancy rate", () => {
    expect(HOURLY_RATE).toBe("£65");
    expect(offerings[0].price).toBe(HOURLY_RATE);
  });

  it("orders the services menu to match the offerings", () => {
    expect(serviceNavigation.map(([path]) => path)).toEqual([
      "/ai-consultancy",
      "/applications",
      "/websites",
    ]);
    expect([...serviceNavigation, ...otherNavigation]).toEqual(navigation);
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

  it("does not repeat features within a package", () => {
    for (const { id, items } of [
      ...websitePlans,
      ...fixedPriceWebsitePackages,
      ...applicationPackages,
    ]) {
      expect(new Set(items).size, id).toBe(items.length);
    }
  });
});

describe("assistant knowledge base", () => {
  it("qualifies document sources and third-party ownership", () => {
    const knowledge = readFileSync("docs/AI-ASSISTANT-KNOWLEDGE.md", "utf8");
    expect(knowledge).toContain("both answers and sources need checking");
    expect(knowledge).toContain("third-party software and services retain their own licences");
    expect(knowledge).not.toMatch(/each answer shows its\s+source/i);
  });
});

describe("pricing copy", () => {
  it("answers the VAT question in the FAQs", () => {
    expect(faqItems.some(([question]) => /VAT/.test(question))).toBe(true);
  });

  it("keeps the FAQs to twelve core questions", () => {
    expect(faqItems).toHaveLength(12);
    expect(faqItems.some(([question]) => /keep AI use safe and private/.test(question))).toBe(true);
  });

  it("describes the included email and avoids promising search rankings", () => {
    const packages = faqItems.find(
      ([question]) => question === "What do the fixed-price website packages include?",
    )[1];
    expect(packages).toContain("one email account");
    expect(packages).toContain("extra email accounts");
    const migration = faqItems.find(([question]) => question.startsWith("Can you redesign"))[1];
    expect(migration).toContain("migration and redirects");
    expect(migration).toContain("no one can guarantee search rankings");
  });
});
