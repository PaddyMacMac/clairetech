import { describe, expect, it } from "vitest";
import { services } from "../../src/data/siteContent.jsx";

describe("services content", () => {
  it("places Java desktop data-processing tools after practical AI features", () => {
    const aiServiceIndex = services.findIndex(({ id }) => id === "ai");
    const desktopTools = services[aiServiceIndex + 1];

    expect(desktopTools).toMatchObject({
      id: "desktop-data-tools",
      title: "Java desktop data-processing tools",
    });
    expect(desktopTools.text).toMatch(/CSV files/);
    expect(desktopTools.detail).toMatch(/validate|invalid/i);
  });
});
