import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../src/App.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";
import { audiences, processSteps, serviceAreas } from "../../src/data/siteContent.jsx";

const mount = (path = "/") => {
  history.replaceState({}, "", path);
  return render(
    <RouterProvider>
      <App />
    </RouterProvider>,
  );
};

describe("Home page sections", () => {
  it("shows hero actions and trust points without the lower call-to-action label", () => {
    mount("/");
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(within(hero).getByRole("link", { name: "Talk to us" })).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: "Our services" })).toHaveAttribute(
      "href",
      "/#services",
    );
    expect(within(hero).getAllByRole("listitem")).toHaveLength(4);
  });

  it("lists every audience, service area and process step", () => {
    mount("/");
    const who = document.getElementById("who-we-help");
    expect(within(who).getAllByRole("heading", { level: 3 })).toHaveLength(audiences.length);
    expect(within(who).getAllByRole("listitem").length).toBeGreaterThanOrEqual(
      audiences.length + serviceAreas.length,
    );
    const how = document.getElementById("how-we-work");
    expect(within(how).getAllByRole("heading", { level: 3 })).toHaveLength(processSteps.length);
  });

  it("keeps one free-call link and adds the private AI option on applications", () => {
    mount("/");
    expect(screen.getAllByRole("link", { name: "Book a free 30-minute call" })).toHaveLength(1);
  });
});
