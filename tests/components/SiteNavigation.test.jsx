import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "../../src/components/SiteNavigation.jsx";
import { HomePage } from "../../src/pages/HomePage.jsx";
import { RouterProvider, useRouter } from "../../src/routing/Router.jsx";

const CurrentPath = () => {
  const { path } = useRouter();

  return <output aria-label="Current path">{path}</output>;
};

describe("site navigation", () => {
  it("uses home section anchors for navigation and renders every target", () => {
    window.history.replaceState({}, "", "/");
    render(
      <RouterProvider>
        <SiteHeader />
        <HomePage />
      </RouterProvider>,
    );

    const navigation = within(
      screen.getByRole("navigation", { name: "Main" }),
    );
    const sectionIds = [
      "home",
      "services",
      "portfolio",
      "about",
      "faqs",
      "contact",
    ];

    expect(navigation.getByRole("link", { name: "Services" })).toHaveAttribute(
      "href",
      "#services",
    );
    expect(navigation.getByRole("link", { name: "Portfolio" })).toHaveAttribute(
      "href",
      "#portfolio",
    );
    expect(navigation.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
      "href",
      "#contact",
    );
    sectionIds.forEach((sectionId) => {
      expect(document.getElementById(sectionId)).not.toBeNull();
    });
  });

  it("keeps page navigation on dedicated routes", () => {
    window.history.replaceState({}, "", "/portfolio");
    render(
      <RouterProvider>
        <SiteHeader />
        <CurrentPath />
      </RouterProvider>,
    );

    const servicesLink = screen.getByRole("link", { name: "Services" });

    expect(servicesLink).toHaveAttribute("href", "/services");
    fireEvent.click(servicesLink);

    expect(screen.getByLabelText("Current path")).toHaveTextContent(
      "/services",
    );
  });
});
