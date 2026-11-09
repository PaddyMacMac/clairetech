import { describe, expect, it } from "vitest";
import { services } from "../../src/data/siteContent.jsx";

describe("services content", () => {
  it("places Java desktop applications after Java web applications", () => {
    const webServiceIndex = services.findIndex(({ id }) => id === "app");
    const webService = services[webServiceIndex];
    const desktopTools = services[webServiceIndex + 1];

    expect(webService.title).toBe("Java web applications");
    expect(desktopTools).toMatchObject({
      id: "desktop-data-tools",
      title: "Java desktop applications",
    });
    expect(desktopTools.text).toMatch(/CSV files/);
    expect(desktopTools.detail).toMatch(/validate|invalid/i);
  });
});
