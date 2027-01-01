import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { audiences, processSteps } from "../../src/shared/siteContent.ts";
import { mount } from "../helpers.jsx";

describe("Home page", () => {
  it("opens with a benefit-led headline and a clear first action", () => {
    mount("/");
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(
      "Less admin. Better systems. For businesses, charities & membership groups.",
    );
    const hero = within(heading.closest("section"));
    expect(hero.getByRole("link", { name: "Book a free 30-minute call" })).toHaveAttribute(
      "href",
      "/contact#intro",
    );
    expect(
      hero
        .getByRole("link", { name: "Book a free 30-minute call" })
        .querySelector(".icon svg.bi-person-video3"),
    ).toBeInTheDocument();
    const servicesLink = hero.getByRole("link", { name: "Our services" });
    expect(servicesLink).toHaveAttribute("href", "/#services");
    expect(servicesLink.querySelector(".icon svg.bi-gear")).toBeInTheDocument();
    expect(hero.getAllByRole("link").map((link) => link.textContent.trim())).toEqual([
      "Book a free 30-minute call",
      "Our services",
    ]);
    expect(hero.getAllByRole("listitem").map((item) => item.textContent.trim())).toEqual([
      "Price agreed before work starts",
      "You own the code we build",
      "Free 30-minute call, no obligation",
    ]);
  });

  it("names its client groups and where it works in the opening copy", () => {
    mount("/");
    const copy = document.querySelector(".hero-copy");
    expect(copy).toHaveTextContent(
      "We build websites, software and AI tools that cut paperwork and help you respond to customers and members faster. Based in Manchester, working with organisations across the UK.",
    );
  });

  it("fills the home hero with animation while keeping its copy over the image", () => {
    mount("/");
    const hero = document.querySelector(".home-hero");
    const image = hero.querySelector(".hero-scene img");
    expect(hero.querySelector(":scope > .hero-atmosphere")).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/assets/img/heroes/solutions.webp");
    expect(hero.querySelector(".hero-copy-panel")).toBeInTheDocument();
  });

  it("shows the three services with their prices and links", () => {
    mount("/");
    const services = document.getElementById("services");
    const cards = services.querySelectorAll(".feature-card");
    expect([...cards].map((card) => card.querySelector("h3").textContent)).toEqual([
      "AI & Automation",
      "Custom Software",
      "Websites & Hosting",
    ]);
    expect(within(services).getByText("£65")).toBeInTheDocument();
    expect(within(services).getByText("£29")).toBeInTheDocument();
    expect(cards[0]).toHaveTextContent(
      "Larger automation builds are scoped and quoted separately.",
    );
    expect(services.querySelector(".section-note")).toBeNull();
    expect(
      [...cards].every((card) => card.querySelector(".price-note")?.textContent === "VAT included"),
    ).toBe(true);
    expect(within(services).getByRole("link", { name: "See software options" })).toHaveAttribute(
      "href",
      "/applications",
    );
  });

  it("lists every audience and process step", () => {
    mount("/");
    const who = document.getElementById("who-we-help");
    expect(within(who).getAllByRole("heading", { level: 3 })).toHaveLength(audiences.length);
    expect(within(who).queryByRole("link")).toBeNull();
    const how = document.getElementById("how-we-work");
    expect(how).toHaveClass("band-alt");
    expect(within(how).getAllByRole("heading", { level: 3 })).toHaveLength(processSteps.length);
  });

  it("uses standard card surfaces for the questions before the contact call to action", () => {
    mount("/");
    const questions = screen.getByRole("list", { name: "Common questions" });
    const cards = questions.querySelectorAll(":scope > li > .info-card");
    expect(cards.length).toBeGreaterThan(0);
    for (const card of cards) expect(card).toHaveClass("info-card", "tone");
  });

  it("starts each workflow once it enters view", () => {
    const observers = new Map();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback) {
          this.callback = callback;
        }

        observe(target) {
          observers.set(target, this);
        }

        disconnect = vi.fn();
      },
    );
    mount("/");

    const lists = document.querySelectorAll(".workflow-circuit-steps");
    expect(lists).toHaveLength(2);
    for (const list of lists) {
      const observer = observers.get(list);
      observer.callback([{ isIntersecting: false }]);
      expect(list).not.toHaveAttribute("data-workflow-started");
      observer.callback([{ isIntersecting: true }]);
      expect(list).toHaveAttribute("data-workflow-started");
      expect(observer.disconnect).toHaveBeenCalledOnce();
    }
  });

  it("shows the enquiry demonstration as one animated circuit, not the support portal", () => {
    mount("/");
    const demo = document.getElementById("see-it-working");
    const circuit = within(demo).getByRole("region", { name: "From enquiry to approved reply" });
    expect(demo.querySelector("details")).toBeNull();
    expect(within(circuit).getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
    expect(circuit.querySelectorAll(".ai-map-spark")).toHaveLength(2);
    expect(
      within(demo).getByRole("list", { name: "Details pulled from the enquiry" }),
    ).toBeInTheDocument();
    expect(within(demo).getByText("Draft awaiting team review")).toBeInTheDocument();
    expect(within(demo).queryByText(/Illustrative example with sample data/)).toBeNull();
    expect(demo.querySelector("img")).not.toBeInTheDocument();
    expect(screen.queryByText("Support portal demo")).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Example workflow" })).toBeNull();
  });

  it("does not repeat the circuit style with the same content on the AI page", () => {
    mount("/");
    expect(screen.queryByRole("heading", { name: "How a session works" })).toBeNull();
  });

  it("keeps one free-call link in the closing call to action", () => {
    mount("/");
    const cta = document.querySelector(".cta-panel");
    expect(within(cta).getAllByRole("link", { name: "Book a free 30-minute call" })).toHaveLength(
      1,
    );
  });

  it("shows the services action after the primary free intro call", () => {
    mount("/");
    const hero = within(screen.getByRole("heading", { level: 1 }).closest("section"));
    expect(hero.getByRole("link", { name: "Book a free 30-minute call" })).toHaveClass(
      "button-primary",
    );
    expect(hero.getAllByRole("link").map((link) => link.textContent.trim())).toEqual([
      "Book a free 30-minute call",
      "Our services",
    ]);
  });

  it("opens the free-call enquiry at the name field", async () => {
    mount("/");
    fireEvent.click(
      within(document.querySelector(".home-hero")).getByRole("link", {
        name: "Book a free 30-minute call",
      }),
    );
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#intro");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect([...document.querySelectorAll('[aria-current="page"]')]).toEqual([
      within(nav).getByRole("link", { name: "Contact", exact: true }),
    ]);
    const nameField = screen.getByRole("textbox", { name: "Your name" });
    await waitFor(() => expect(nameField).toHaveFocus());
    expect(nameField.scrollIntoView).toHaveBeenCalledWith({ block: "center", behavior: "instant" });
  });
});

describe("Enquiry demonstration", () => {
  it("places the introduction directly above the enquiry panel without extra links", () => {
    mount("/");
    const demo = document.getElementById("see-it-working");
    expect(within(demo).getByRole("heading", { level: 2 })).toHaveTextContent(
      "Answer enquiries faster without losing control",
    );
    const intro = demo.querySelector(".section-heading");
    expect(intro).toHaveTextContent(
      "Example workflow: AI drafts a reply; your team reviews it before sending.",
    );
    expect(demo).not.toHaveTextContent("AI IN PRACTICE");
    expect(intro.nextElementSibling).toHaveClass("demo-panel", "tone");
    expect(within(demo).queryByRole("link")).toBeNull();
  });

  it("lets visitors choose the kind of organisation to follow", () => {
    mount("/");
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent.trim())).toEqual([
      "Trades & services",
      "Charities & groups",
      "Membership bodies",
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/our boiler stopped working/)).toBeInTheDocument();
    const panels = screen.getAllByRole("tabpanel", { hidden: true });
    expect(panels).toHaveLength(tabs.length);
    tabs.forEach((tab, index) => {
      expect(tab).toHaveAttribute("aria-controls", panels[index].id);
      expect(panels[index]).toHaveAttribute("aria-labelledby", tab.id);
    });

    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/volunteer on Saturdays/)).toBeInTheDocument();
    expect(screen.queryByText(/our boiler stopped working/)).toBeNull();
    expect(screen.getByRole("tabpanel", { name: "Charities & groups" })).toBe(panels[1]);
    expect(panels[0]).toHaveAttribute("hidden");
  });

  it("keeps sample reply drafts cautious when enquiries lack the answer", () => {
    mount("/");
    expect(screen.getByText(/checking availability/)).toBeInTheDocument();
    expect(screen.queryByText(/Thursday morning|Friday afternoon/)).toBeNull();

    const tabs = screen.getAllByRole("tab");
    fireEvent.click(tabs[1]);
    expect(screen.getByText(/check our current volunteer guidance/)).toBeInTheDocument();
    expect(screen.queryByText(/we arrange DBS checks for all volunteers/i)).toBeNull();

    fireEvent.click(tabs[2]);
    expect(screen.getByText(/share your membership number/)).toBeInTheDocument();
    expect(screen.queryByText(/your renewal is due next month/i)).toBeNull();
  });

  it("pairs each selected tab with its own panel colour and a single visible workflow", () => {
    mount("/");
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((tab) => tab.dataset.tone)).toEqual(["violet", "cyan", "pink"]);
    for (const tab of tabs) {
      fireEvent.click(tab);
      expect(screen.getByRole("tab", { selected: true })).toBe(tab);
      const panel = screen.getByRole("tabpanel");
      expect(panel).toHaveAttribute("data-tone", tab.dataset.tone);
      expect(panel).toHaveAttribute("id", tab.getAttribute("aria-controls"));
      expect(within(panel).getByRole("region")).toBeVisible();
      expect(
        within(panel).getByRole("region").querySelector(".workflow-circuit-steps"),
      ).toHaveAttribute("data-tone", tab.dataset.tone);
    }
  });

  it("moves between the choices with the arrow keys", () => {
    mount("/");
    const [first, second, last] = screen.getAllByRole("tab");
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { key: "ArrowLeft" });
    expect(first).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(first, { key: "End" });
    expect(last).toHaveFocus();
    expect(screen.getByRole("tabpanel", { name: "Membership bodies" })).toBeVisible();
    fireEvent.keyDown(last, { key: "Home" });
    expect(first).toHaveFocus();
  });
});

describe("Homepage services and demos", () => {
  it("shows the moving services ticker directly below the hero", () => {
    mount("/");
    const ticker = screen.getByRole("region", { name: "What we do and how AI helps" });
    expect(document.querySelector(".home-hero").nextElementSibling).toBe(ticker);
    const services = within(ticker).getByRole("list", { name: "Our services" });
    const ai = within(ticker).getByRole("list", { name: "What AI can do for you" });
    expect(services.textContent).toContain("Custom Software");
    expect(ai.textContent).toContain("Draft replies for human review");
    expect(ai.textContent).not.toContain("Be found in AI answers");
    expect(ai.textContent).not.toContain("VectorBase AI search demo");
    expect(ticker.textContent).not.toMatch(/Spring Boot|Java|RAG|MCP/);
    expect(ticker.textContent).not.toMatch(/£|Quoted|per month|per hour/);
    expect(ticker.querySelectorAll(".ticker-row")).toHaveLength(2);
    ticker.querySelectorAll(".ticker-row").forEach((row) => {
      const [list, copy] = row.querySelectorAll(".ticker-list");
      expect(copy).toHaveAttribute("aria-hidden", "true");
      expect(list.children).toHaveLength(copy.children.length);
    });
  });

  it("places the VectorBase showcase immediately after the audience section", () => {
    mount("/");
    const audience = document.getElementById("who-we-help");
    const showcase = document.getElementById("ai-demo");
    expect(showcase.previousElementSibling).toBe(audience);
    expect(
      within(showcase).getByRole("heading", { name: "Try AI-powered product search" }),
    ).toBeVisible();
  });
});

describe("About page", () => {
  it("shows a styled technology stack beside the About story", () => {
    mount("/about");
    const section = document.getElementById("technology-stack");
    expect(section).toHaveClass("workflow-card");
    expect(
      within(section).getByRole("heading", { name: "Technologies we work with" }),
    ).toBeVisible();
    const technologies = section.querySelectorAll(".workflow-circuit-node");
    expect(technologies).toHaveLength(6);
    expect(
      [...technologies].map((item) => item.querySelector(".workflow-circuit-label").textContent),
    ).toEqual([
      "01 / Frontend",
      "02 / Backend",
      "03 / Spring AI",
      "04 / Data and document search",
      "05 / Hosting",
      "06 / Delivery",
    ]);
    technologies.forEach((item) => expect(item.querySelector(".icon")).toBeInTheDocument());
    expect(section.querySelectorAll(".workflow-circuit-connector")).toHaveLength(5);
  });

  it("speaks as one studio, without personal experience claims", () => {
    mount("/about");
    const main = document.querySelector("main");
    expect(main).not.toHaveTextContent(/15\+? years|first[- ]class|honours|Computer Science/i);
    expect(main).not.toHaveTextContent(/\bI\b(?!\.)/);
    expect(
      screen.getByRole("heading", {
        name: "Engineers who explain things in plain English",
      }),
    ).toBeInTheDocument();
  });

  it("keeps the technology stack with the About story", () => {
    mount("/about");
    const heading = screen.getByRole("heading", { name: "Who we are & how we work", level: 2 });
    expect(heading).toBeVisible();
    expect(heading.querySelector(".heading-line-accent")).toHaveTextContent("how we work");
    const topics = document.querySelectorAll(".about-story > section");
    expect([...topics].map((topic) => topic.querySelector("h3").textContent)).toEqual([
      "Engineers who explain things in plain English",
      "Software that fits how you work",
      "AI that does a specific job",
      "Security, privacy and accountability",
    ]);
    expect([...topics].map((topic) => topic.querySelectorAll("p").length)).toEqual([2, 1, 1, 1]);
    expect(document.getElementById("technology-stack").closest(".about-introduction")).toBe(
      document.querySelector(".about-introduction"),
    );
  });
});
