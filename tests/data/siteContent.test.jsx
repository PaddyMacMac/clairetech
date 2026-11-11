import { describe, expect, it } from "vitest";
import { services } from "../../src/data/siteContent.jsx";

describe("services content", () => {
  it("leads with AI and covers automation, apps, websites and modernisation", () => {
    expect(services.map(({ id }) => id)).toEqual([
      "ai",
      "automation",
      "app",
      "web",
      "modernise",
      "ai-consultancy",
    ]);
  });

  it("describes automation around CSV files and validation", () => {
    const automation = services.find(({ id }) => id === "automation");

    expect(automation.text).toMatch(/CSV files/);
    expect(automation.detail).toMatch(/validate|invalid/i);
  });
});

