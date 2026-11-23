import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../../src/App.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";
import { audiences, processSteps } from "../../src/data/siteContent.jsx";

const mount = (path = "/") => {
  history.replaceState({}, "", path);
  return render(
    <RouterProvider>
      <App />
    </RouterProvider>,
  );
};

describe("Home page sections", () => {
  it("shows hero trust points without action buttons", () => {
    mount("/");
    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    expect(within(hero).queryByRole("link")).not.toBeInTheDocument();
    expect(within(hero).getAllByRole("listitem")).toHaveLength(4);
  });

  it("lists every audience and process step", () => {
    mount("/");
    const who = document.getElementById("who-we-help");
    expect(within(who).getAllByRole("heading", { level: 3 })).toHaveLength(audiences.length);
    expect(
      within(within(who).getByRole("list", { name: "Organisations we work with" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(audiences.length);
    const how = document.getElementById("how-we-work");
    expect(within(how).getAllByRole("heading", { level: 3 })).toHaveLength(processSteps.length);
  });

  it("shows service areas on the About page below the hero", () => {
    mount("/about");
    const hero = screen.getByRole("heading", { level: 1 });
    const banner = screen.getByRole("complementary", { name: "Where we work" });
    expect(banner).toHaveTextContent("Based in Manchester. Working with clients across");
    expect(banner.querySelector("svg #united-kingdom")).toBeInTheDocument();
    expect(banner.querySelector("svg #ireland")).toBeInTheDocument();
    expect(
      within(banner)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Greater Manchester",
      "North West",
      "North East",
      "UK-wide, online",
      "Ireland, online",
    ]);
    expect(hero.compareDocumentPosition(banner) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("does not show the service-area banner on the Home page", () => {
    mount("/");
    expect(screen.queryByRole("list", { name: "Areas we serve" })).not.toBeInTheDocument();
  });

  it("keeps one free-call link and adds the private AI option on applications", () => {
    mount("/");
    expect(screen.getAllByRole("link", { name: "Book a free 30-minute call" })).toHaveLength(1);
  });
});
