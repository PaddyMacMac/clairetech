import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { mobileSectionIds } from "../../src/routing/mobileSections.js";
import { mountPhone } from "../helpers.jsx";

describe("Phone one-page layout", () => {
  it("renders every menu page once, in menu order", () => {
    mountPhone();
    const ids = Object.values(mobileSectionIds);
    const sections = [...document.querySelectorAll(".mobile-page-section")].map((el) => el.id);
    expect(sections).toEqual(ids);
    const allIds = [...document.querySelectorAll("[id]")].map((element) => element.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("shows the home hero image but no other page images beside headlines", () => {
    mountPhone();
    expect(document.querySelector("#mobile-home .hero-scene img")).toHaveAttribute(
      "src",
      "/assets/img/heroes/solutions.webp",
    );
    expect(document.querySelectorAll(".hero-scene-wide")).not.toHaveLength(0);
  });

  it("starts every card group and dense card closed behind a toggle", () => {
    mountPhone();
    const disclosures = [...document.querySelectorAll("main details")];
    expect(disclosures.length).toBeGreaterThan(20);
    disclosures.forEach((disclosure) => expect(disclosure).not.toHaveAttribute("open"));
    const toggles = [...document.querySelectorAll("#mobile-home .group-toggle")].map((toggle) =>
      toggle.textContent.trim(),
    );
    expect(toggles).toEqual([
      "Services we offer",
      "Organisations we work with",
      "Practical uses of AI",
      "Why organisations choose ClaireTech",
      "How a ClaireTech project works",
    ]);
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    document
      .querySelectorAll("#mobile-faqs .faq-question")
      .forEach((question) => expect(question).toHaveAttribute("aria-expanded", "false"));
  });

  it("opens a card group from its toggle", () => {
    mountPhone();
    const group = screen.getByText("Organisations we work with").closest("details");
    fireEvent.click(group.querySelector("summary"));
    expect(group).toHaveAttribute("open");
    expect(within(group).getAllByRole("listitem")).toHaveLength(6);
  });

  it("keeps Home in the menu rather than beside the Menu button", () => {
    mountPhone();
    const header = document.querySelector(".header");
    expect(header.querySelector(".compact-nav-actions")).toHaveTextContent("Menu");
    expect(header.querySelector(".compact-nav-actions")).not.toHaveTextContent("Home");
    expect(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", {
        name: "Home",
      }),
    ).toBeInTheDocument();
  });

  it("keeps price and name visible when a plan card is collapsed", () => {
    mountPhone("/websites");
    const card = document.querySelector("#monthly-plans .plan-card");
    expect(card.tagName).toBe("DETAILS");
    expect(card).not.toHaveAttribute("open");
    const head = card.querySelector("summary");
    expect(head).toHaveTextContent("Website Essentials");
    expect(head).toHaveTextContent("£29");
    fireEvent.click(head);
    expect(card).toHaveAttribute("open");
    expect(within(card).getByRole("link", { name: "Choose Essentials" })).toBeVisible();
  });

  it("shows application plan names and prices without category labels on phones", () => {
    mountPhone("/applications");
    const cards = document.querySelectorAll("#applications .plan-card");
    expect(cards).toHaveLength(3);
    cards.forEach((card) => {
      const head = card.querySelector("summary");
      expect(head.querySelector(".card-tag")).toBeNull();
      expect(head.querySelector("h3")).toBeInTheDocument();
      expect(head).toHaveTextContent("Quoted after scoping");
    });
  });

  it("preserves open cards when navigating between sections", () => {
    mountPhone();
    const workflow = within(document.getElementById("mobile-home"))
      .getByText("From enquiry to approved reply")
      .closest("details");
    fireEvent.click(workflow.querySelector("summary"));
    expect(workflow).toHaveAttribute("open");
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", {
        name: "About",
      }),
    );
    expect(workflow).toHaveAttribute("open");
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

  it("scrolls to the selected section from the menu", async () => {
    mountPhone();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(within(nav).getByRole("link", { name: "Websites" }));
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    await waitFor(() =>
      expect(document.getElementById("mobile-websites").scrollIntoView).toHaveBeenCalled(),
    );
  });

  it("scrolls to the enquiry field and keeps the contact selection", async () => {
    mountPhone();
    const home = document.getElementById("mobile-home");
    fireEvent.click(within(home).getByRole("link", { name: "Book a free 30-minute call" }));
    expect(location.hash).toBe("#intro");
    expect(screen.getByLabelText("We’re interested in")).toHaveValue("Free 30-minute intro call");
    await waitFor(() => expect(screen.getByLabelText("Your name")).toHaveFocus());
  });

  it("refocuses the form when the same enquiry link is selected again", async () => {
    mountPhone();
    const link = within(document.getElementById("mobile-home")).getByRole("link", {
      name: "Book a free 30-minute call",
    });
    fireEvent.click(link);
    const name = screen.getByLabelText("Your name");
    await waitFor(() => expect(name).toHaveFocus());
    name.blur();
    fireEvent.click(link);
    await waitFor(() => expect(name).toHaveFocus());
  });

  it("does not confuse a contact enquiry fragment with another page's section", async () => {
    mountPhone("/contact#readiness");
    await waitFor(() => expect(screen.getByLabelText("Your name")).toHaveFocus());
    expect(vi.mocked(Element.prototype.scrollIntoView).mock.instances).not.toContain(
      document.getElementById("readiness"),
    );
    expect(screen.getByLabelText("We’re interested in")).toHaveValue(
      "AI and automation consultancy",
    );
  });

  it("honours direct links, history, and switching back to the desktop layout", async () => {
    const { setPhone } = mountPhone("/websites#fixed-price");
    await waitFor(() =>
      expect(document.getElementById("fixed-price").scrollIntoView).toHaveBeenCalled(),
    );
    act(() => {
      history.pushState({}, "", "/about");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await waitFor(() =>
      expect(document.getElementById("mobile-about").scrollIntoView).toHaveBeenCalled(),
    );
    setPhone(false);
    expect(document.getElementById("mobile-home")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Technology that works. Less admin. More impact.",
    );
    expect(document.querySelector("main details")).toBeNull();
  });
});
