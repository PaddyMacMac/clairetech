import { describe, expect, it } from "vitest";
import { hasPrerenderedApp } from "../../src/shared/hydration.ts";

describe("client hydration detection", () => {
  it("does not mistake the prerender placeholder comment for server-rendered markup", () => {
    const root = document.createElement("div");
    root.innerHTML = "<!--app-html-->";

    expect(root.hasChildNodes()).toBe(true);
    expect(hasPrerenderedApp(root)).toBe(false);
  });

  it("hydrates when the server-rendered page contains its main element", () => {
    const root = document.createElement("div");
    root.innerHTML = '<a class="skip-link" href="#main">Skip to content</a><main id="main"></main>';

    expect(hasPrerenderedApp(root)).toBe(true);
  });
});
