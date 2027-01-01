import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mountPhone } from "../helpers.jsx";

describe("Phone pages", () => {
  afterEach(() => vi.useRealTimers());

  it("renders only the requested page with a single main heading", () => {
    mountPhone("/websites");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Business websites");
    expect(screen.queryByText("Your questions.")).not.toBeInTheDocument();
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each([
    ["/ai-consultancy", "/assets/img/heroes/about.webp"],
    ["/ai-consultancy-cost", "/assets/img/heroes/packages.webp"],
    ["/applications", "/assets/img/heroes/packages.webp"],
    ["/websites", "/assets/img/heroes/home.webp"],
    ["/examples", "/assets/img/heroes/examples.webp"],
    ["/about", "/assets/img/heroes/about.webp"],
    ["/faqs", "/assets/img/heroes/faqs.webp"],
    ["/contact", "/assets/img/heroes/contact.webp"],
    ["/privacy", "/assets/img/heroes/privacy.webp"],
  ])("includes the %s hero illustration on phones", (path, image) => {
    mountPhone(path);
    expect(document.querySelector(".page-hero .hero-scene img")).toHaveAttribute("src", image);
  });

  it("shows every card group in full, without toggles", () => {
    mountPhone();
    expect(document.querySelector("main .info-grid")?.closest("details")).toBeNull();
    expect(document.querySelector("main .feature-grid")?.closest("details")).toBeNull();
    expect(screen.getByRole("list", { name: "Organisations we work with" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Charities and community groups" })).toBeVisible();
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
    fireEvent.click(screen.getAllByRole("link", { name: "Book a free 30-minute call" })[0]);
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

  it("styles the desktop launcher and hides it on phones without hiding the chat panel", async () => {
    mountPhone();
    const host = document.createElement("div");
    host.id = "fab-root";

    try {
      await act(async () => document.body.append(host));
      const shadow = host.attachShadow({ mode: "open" });
      await waitFor(() => expect(shadow.querySelector("style")).not.toBeNull());
      const style = shadow.querySelector("style");
      expect(style.media).toBe("");
      expect(style.textContent).toContain(".bpFabWrapper");
      expect(style.textContent).toContain(".bpFabContainer");
      expect(style.textContent).toContain(".bpFabIcon");
      expect(style.textContent).toContain("var(--primary-gloss), var(--neon)");
      expect(style.textContent).toContain("@media (max-width: 767.98px)");
      expect(style.textContent).not.toContain(".bpWebchat");
    } finally {
      host.remove();
    }
  });

  it("waits for the desktop Botpress widget and opens it from the mobile header", async () => {
    vi.useFakeTimers();
    mountPhone();
    const button = screen.getByRole("button", { name: "Open chat" });
    fireEvent.click(button);
    expect(screen.getByRole("status")).toHaveTextContent("Opening chat");

    const widget = {
      initialized: false,
      state: "initial",
      open: vi.fn(() => {
        widget.state = "opened";
      }),
    };
    vi.stubGlobal("botpress", widget);
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(widget.open).not.toHaveBeenCalled();

    widget.initialized = true;
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(widget.open).toHaveBeenCalledOnce();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    widget.state = "closed";
    fireEvent.click(button);
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(widget.open).toHaveBeenCalledTimes(2);
  });

  it("offers a contact link if the desktop Botpress widget never opens", async () => {
    vi.useFakeTimers();
    const open = vi.fn();
    vi.stubGlobal("botpress", { initialized: true, state: "closed", open });
    mountPhone();
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    await act(() => vi.advanceTimersByTimeAsync(10000));
    expect(open).toHaveBeenCalledOnce();
    const notice = screen.getByRole("alert");
    expect(notice).toHaveTextContent("Chat is unavailable");
    expect(within(notice).getByRole("link", { name: "Contact us instead." })).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});
