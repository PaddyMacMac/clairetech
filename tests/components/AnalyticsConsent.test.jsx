import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import AnalyticsConsent from "../../src/components/AnalyticsConsent.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";

const mount = (path = "/", reload = vi.fn()) =>
  render(
    <RouterProvider>
      <AnalyticsConsent path={path} reload={reload} />
    </RouterProvider>,
  );

const tag = () => document.querySelector('script[src*="googletagmanager.com/gtag/js"]');

beforeEach(() => {
  localStorage.clear();
  history.replaceState({}, "", "/");
  delete window.dataLayer;
  delete window.gtag;
  delete window["ga-disable-G-H1DK1DMK8W"];
});

afterEach(() => {
  tag()?.remove();
  localStorage.clear();
});

describe("analytics consent", () => {
  it("does not load Google Analytics until accepted", () => {
    mount();
    expect(tag()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reject analytics" }));
    expect(tag()).toBeNull();
    expect(localStorage.getItem("clairetech-analytics-consent")).toBe("rejected");
  });

  it("loads the GA4 tag and sends one page view per route after consent", () => {
    const { rerender } = mount();
    fireEvent.click(screen.getByRole("button", { name: "Accept analytics" }));
    expect(tag()).toHaveAttribute(
      "src",
      "https://www.googletagmanager.com/gtag/js?id=G-H1DK1DMK8W",
    );
    expect([...window.dataLayer].map((args) => Array.from(args)[0])).toEqual([
      "js",
      "config",
      "event",
    ]);
    expect(Array.from(window.dataLayer[2])[2].page_location).toBe(`${location.origin}/`);
    rerender(
      <RouterProvider>
        <AnalyticsConsent path="/websites" />
      </RouterProvider>,
    );
    expect(Array.from(window.dataLayer[3])[2].page_location).toBe(`${location.origin}/websites`);
    expect(window.dataLayer).toHaveLength(4);
  });

  it("restores consent and allows visitors to withdraw it", () => {
    localStorage.setItem("clairetech-analytics-consent", "accepted");
    const reload = vi.fn();
    mount("/", reload);
    expect(tag()).not.toBeNull();
    fireEvent(window, new Event("clairetech:cookie-settings"));
    fireEvent.click(screen.getByRole("button", { name: "Reject analytics" }));
    expect(localStorage.getItem("clairetech-analytics-consent")).toBe("rejected");
    expect(window["ga-disable-G-H1DK1DMK8W"]).toBe(true);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("does not load analytics if the choice cannot be saved", () => {
    mount();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    fireEvent.click(screen.getByRole("button", { name: "Accept analytics" }));
    expect(tag()).toBeNull();
    expect(screen.getByRole("alert")).toHaveTextContent("could not be saved");
  });

  it("stops analytics when consent is withdrawn in another tab", () => {
    localStorage.setItem("clairetech-analytics-consent", "accepted");
    const reload = vi.fn();
    mount("/", reload);
    fireEvent(
      window,
      new StorageEvent("storage", {
        key: "clairetech-analytics-consent",
        newValue: "rejected",
      }),
    );
    expect(window["ga-disable-G-H1DK1DMK8W"]).toBe(true);
    expect(reload).toHaveBeenCalledOnce();
  });

  it("stops analytics even if withdrawal cannot be saved", () => {
    localStorage.setItem("clairetech-analytics-consent", "accepted");
    mount();
    fireEvent(window, new Event("clairetech:cookie-settings"));
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    fireEvent.click(screen.getByRole("button", { name: "Reject analytics" }));
    expect(window["ga-disable-G-H1DK1DMK8W"]).toBe(true);
    expect(screen.getByRole("alert")).toHaveTextContent("may not persist");
  });
});
