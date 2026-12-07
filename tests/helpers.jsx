import { act, render } from "@testing-library/react";
import { vi } from "vitest";
import App from "../src/App.jsx";
import { RouterProvider } from "../src/routing/Router.jsx";

export const mount = (path = "/") => {
  history.replaceState({}, "", path);
  return render(
    <RouterProvider>
      <App />
    </RouterProvider>,
  );
};

// Mounts the site on a phone-sized screen. Returns a switch for resizing.
export const mountPhone = (path = "/") => {
  const listeners = new Set();
  const phone = {
    matches: true,
    addEventListener: (_, listener) => listeners.add(listener),
    removeEventListener: (_, listener) => listeners.delete(listener),
  };
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query) =>
      query === "(max-width: 767.98px)"
        ? phone
        : { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() },
    ),
  );
  mount(path);
  return {
    setPhone: (matches) => {
      phone.matches = matches;
      act(() => listeners.forEach((listener) => listener()));
    },
  };
};

export const allPaths = [
  "/",
  "/ai-consultancy",
  "/applications",
  "/websites",
  "/examples",
  "/about",
  "/faqs",
  "/contact",
  "/privacy",
  "/ai-consultancy-cost",
  "/manchester",
];
