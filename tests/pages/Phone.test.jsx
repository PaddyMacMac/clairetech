import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mountPhone } from "../helpers.jsx";

describe("Phone pages", () => {
  afterEach(() => {
    delete window.botpress;
    vi.useRealTimers();
  });

  it("renders only the requested page with a single main heading", () => {
    mountPhone("/websites");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Business websites");
    expect(screen.queryByText("Your questions.")).not.toBeInTheDocument();
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each([
    ["/ai-consultancy", "services"],
    ["/applications", "packages"],
    ["/websites", "home"],
    ["/examples", "examples"],
    ["/about", "about"],
    ["/faqs", "faqs"],
    ["/contact", "contact"],
    ["/privacy", "privacy"],
  ])("includes the %s hero illustration on phones", (path, scene) => {
    mountPhone(path);
    expect(document.querySelector(".page-hero .hero-scene img")).toHaveAttribute(
      "src",
      `/assets/img/heroes/${scene}.webp`,
    );
  });

  it("shows services initially and leaves supporting groups collapsed", () => {
    mountPhone();
    expect(screen.getByText("Services we offer").closest("details")).toHaveAttribute("open");
    expect(screen.getByText("Organisations we work with").closest("details")).not.toHaveAttribute(
      "open",
    );
    expect(screen.getByRole("link", { name: "Compare website plans" })).toBeVisible();
  });

  it("shows plan comparisons and key benefits while details remain collapsed", () => {
    mountPhone("/websites");
    const comparison = screen.getByLabelText("Monthly website plan comparison");
    expect(comparison).toHaveTextContent("Up to 5 pages · 1 email · email support");
    expect(comparison).toHaveTextContent("Up to 15 pages · 3 emails · priority support");
    const card = document.querySelector("#monthly-plans .plan-card");
    expect(card).not.toHaveAttribute("open");
    expect(card.querySelector("summary")).toHaveTextContent("£29");
    expect(card.querySelector("summary")).toHaveTextContent("A managed five-page website");
    fireEvent.click(card.querySelector("summary"));
    expect(within(card).getByRole("link", { name: "Choose Essentials" })).toBeVisible();
  });

  it("shows application names and prices without category labels", () => {
    mountPhone("/applications");
    const cards = document.querySelectorAll("#applications .plan-card");
    expect(cards).toHaveLength(3);
    cards.forEach((card) => {
      expect(card.querySelector("summary .card-tag")).toBeNull();
      expect(card.querySelector("summary")).toHaveTextContent("Quoted after scoping");
    });
  });

  it("opens one FAQ answer at a time", () => {
    mountPhone("/faqs");
    const [first, second] = [...document.querySelectorAll(".faq-question")];
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("places the technology disclosure after the complete About story", () => {
    mountPhone("/about");
    const story = document.querySelector(".about-story");
    const panel = document.querySelector(".about-layout > .workflow-card");
    expect(story.nextElementSibling).toBe(panel);
    expect(story.querySelectorAll(":scope > section")).toHaveLength(4);
    const summary = panel.querySelector("summary.panel-head");
    expect(summary.querySelector(".icon-box .icon")).toBeInTheDocument();
    expect(
      within(summary).getByRole("heading", { name: "Technologies we work with" }),
    ).toBeVisible();
    expect(panel).not.toHaveAttribute("open");
  });

  it("navigates between separate pages from the menu", () => {
    mountPhone();
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", {
        name: "Websites",
      }),
    );
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Business websites");
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Services we offer")).not.toBeInTheDocument();
  });

  it("opens the selected contact enquiry and focuses the form", async () => {
    mountPhone();
    fireEvent.click(screen.getByRole("link", { name: "Book a free intro call" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#intro");
    expect(screen.getByLabelText("We’re interested in")).toHaveValue("Free 30-minute intro call");
    await waitFor(() => expect(screen.getByLabelText("Your name")).toHaveFocus());
  });

  it("honours direct section links and browser history", async () => {
    const { setPhone } = mountPhone("/websites#fixed-price");
    await waitFor(() =>
      expect(document.getElementById("fixed-price").scrollIntoView).toHaveBeenCalled(),
    );
    act(() => {
      history.pushState({}, "", "/about");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Technology that works");
    setPhone(false);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Technology that works");
  });

  it("offers a non-floating chat control and reports when chat is unavailable", () => {
    vi.useFakeTimers();
    mountPhone();
    const chat = screen.getByRole("button", { name: "Open chat" });
    fireEvent.click(chat);
    expect(screen.getByRole("status")).toHaveTextContent("Opening chat");
    act(() => vi.advanceTimersByTime(8000));
    expect(screen.getByRole("alert")).toHaveTextContent("Chat is unavailable");
    const listeners = {};
    window.botpress = {
      on: vi.fn((event, listener) => {
        listeners[event] = listener;
      }),
      open: vi.fn(() => listeners["webchat:opened"]()),
    };
    fireEvent.click(chat);
    expect(window.botpress.open).toHaveBeenCalledOnce();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("opens chat after the widget loads and initialises without requiring another tap", () => {
    vi.useFakeTimers();
    mountPhone();
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));

    const listeners = {};
    const open = vi
      .fn()
      .mockImplementationOnce(() => {
        throw new Error("Webchat is not initialized");
      })
      .mockImplementation(() => listeners["webchat:opened"]());
    window.botpress = {
      on: vi.fn((event, listener) => {
        listeners[event] = listener;
      }),
      open,
    };
    act(() => vi.advanceTimersByTime(100));
    expect(open).toHaveBeenCalledOnce();
    act(() => listeners["webchat:initialized"]());
    expect(open).toHaveBeenCalledTimes(2);
    act(() => vi.advanceTimersByTime(8000));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("reports when chat does not open after the request", () => {
    vi.useFakeTimers();
    window.botpress = { on: vi.fn(), open: vi.fn() };
    mountPhone();
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    act(() => vi.advanceTimersByTime(8000));
    expect(screen.getByRole("alert")).toHaveTextContent("Chat is unavailable");
  });
});
