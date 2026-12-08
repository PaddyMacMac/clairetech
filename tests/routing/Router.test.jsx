import { fireEvent, render, screen, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppLink, RouterProvider, useRouter } from "../../src/routing/Router.jsx";

const CurrentPath = () => {
  const { path } = useRouter();

  return <output aria-label="Current path">{path}</output>;
};

const renderRouter = () =>
  render(
    <RouterProvider>
      <CurrentPath />
      <AppLink to="/services" trackCurrent>
        Services
      </AppLink>
    </RouterProvider>,
  );

describe("RouterProvider and AppLink", () => {
  it("navigates to a page and marks its link as current", () => {
    window.history.replaceState({}, "", "/");
    renderRouter();

    fireEvent.click(screen.getByRole("link", { name: "Services" }));

    expect(screen.getByLabelText("Current path")).toHaveTextContent("/services");
    expect(window.location.pathname).toBe("/services");
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
  });

  it("does not intercept modified clicks", () => {
    window.history.replaceState({}, "", "/");
    const pushState = vi.spyOn(window.history, "pushState");
    render(
      <RouterProvider>
        <div onClick={(event) => event.preventDefault()}>
          <CurrentPath />
          <AppLink to="/services">Services</AppLink>
        </div>
      </RouterProvider>,
    );
    const link = screen.getByRole("link", { name: "Services" });

    fireEvent.click(link, { ctrlKey: true });

    expect(pushState).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Current path")).toHaveTextContent("/");
    expect(window.location.pathname).toBe("/");
  });

  it("updates the current page when browser history changes", () => {
    window.history.replaceState({}, "", "/");
    renderRouter();

    act(() => {
      window.history.pushState({}, "", "/about");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    expect(screen.getByLabelText("Current path")).toHaveTextContent("/about");
  });

  it("keeps section fragments on the current page", () => {
    window.history.replaceState({}, "", "/");
    renderRouter();

    act(() => {
      window.history.replaceState({}, "", "/#services");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

    expect(screen.getByLabelText("Current path")).toHaveTextContent("/");
    expect(window.location.hash).toBe("#services");
  });

  it("tracks the current page when its link points to a different section", () => {
    render(
      <RouterProvider initialPath="/services#overview">
        <AppLink to="/services#pricing" trackCurrent>
          Services
        </AppLink>
      </RouterProvider>,
    );

    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
  });
});
