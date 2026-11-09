import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WebsitePackages } from "../../src/components/WebsitePackages.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";

describe("website packages", () => {
  it("explains the WordPress and static website offers", () => {
    render(
      <RouterProvider>
        <WebsitePackages />
      </RouterProvider>,
    );

    expect(
      screen.getByRole("heading", { name: "WordPress website £249" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/update text, photos, opening hours and offers yourself/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Simple static website £199" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/up to five pages/i)).toHaveLength(2);
    expect(screen.getByText(/12 months of website hosting/i)).toBeInTheDocument();
    expect(
      screen.getByText(/no WordPress dashboard, themes or plugin updates/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ask about the static website" }),
    ).toHaveClass("btn-light");
  });
});
