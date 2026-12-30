import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, afterEach, vi } from "vitest";
import ThemeToggle from "../../src/layout/ThemeToggle.tsx";

afterEach(() => {
  vi.restoreAllMocks();
  delete document.documentElement.dataset.theme;
  localStorage.removeItem("clairetech-theme");
});

it("reflects the current palette and switches both ways", async () => {
  document.documentElement.dataset.theme = "dark";
  render(<ThemeToggle />);
  const button = screen.getByRole("button", { name: "Dark mode" });
  expect(button).toHaveAttribute("aria-pressed", "true");
  for (const theme of ["light", "dark"]) {
    await userEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe(theme);
    expect(localStorage.getItem("clairetech-theme")).toBeNull();
    expect(button).toHaveAttribute("aria-pressed", String(theme === "dark"));
  }
});

it("switches even when the browser blocks storage", async () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Storage blocked");
  });
  render(<ThemeToggle />);
  await userEvent.click(screen.getByRole("button", { name: "Dark mode" }));
  expect(document.documentElement.dataset.theme).toBe("dark");
});

it("defaults to light before React starts, independent of system colours", async () => {
  const { readFileSync } = await import("node:fs");
  const template = readFileSync("index.html", "utf8");
  const page = new DOMParser().parseFromString(template, "text/html");
  expect(page.documentElement.dataset.theme).toBe("light");
  expect(template).not.toContain("prefers-color-scheme");
  expect(template).not.toContain("clairetech-theme");
});
