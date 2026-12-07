import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { seoRoutes } from "../../src/data/seo.jsx";
import { faqItems } from "../../src/data/siteContent.jsx";
import { allPaths, mount, mountPhone } from "../helpers.jsx";

const publicPages = allPaths.filter((path) => path !== "/privacy");

describe("Every page", () => {
  it("shows a decorative illustration on the 404 page", () => {
    mount("/unknown-page");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404. Page not found.");
    expect(document.querySelector(".hero-heading-mark svg.bi-file-earmark-x")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Back to home" })).not.toBeInTheDocument();
    const image = document.querySelector(".page-hero .hero-scene img");
    expect(image).toHaveAttribute("src", "/assets/img/heroes/not-found.svg");
    expect(image).toHaveAttribute("alt", "");
  });

  it.each([...allPaths, "/unknown-page"])("places the heading beside its icon on %s", (path) => {
    mount(path);
    const heading = screen.getByRole("heading", { level: 1 });
    const intro = heading.closest(".hero-heading-intro");
    expect(intro.querySelector(".hero-heading-mark .icon svg")).toBeInTheDocument();
    expect(heading.parentElement).toBe(intro);
  });

  it.each([...allPaths, "/missing"])("has one h1 and complete action icons on %s", (path) => {
    mount(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.querySelector(".brand-wordmark small")).toHaveTextContent(
      "AI · AUTOMATION · SOFTWARE · WEBSITES",
    );
    document.querySelectorAll("main .button, .nav-link").forEach((action) => {
      expect(action.querySelector(".icon svg")).not.toBeNull();
    });
  });

  it.each(allPaths)("sets the browser title from the SEO data on %s", (path) => {
    mount(path);
    expect(document.title).toBe(seoRoutes[path].title);
  });

  it.each(publicPages)("never claims personal experience or qualifications on %s", (path) => {
    mount(path);
    expect(document.querySelector("main")).not.toHaveTextContent(
      /15\+? years|first[- ]class honours/i,
    );
  });

  it("uses plural wording and no first-person singular in page copy", () => {
    // FAQ questions are written in the visitor's voice, so they are not checked.
    for (const path of publicPages.filter((page) => page !== "/faqs")) {
      mount(path);
      expect(document.querySelector("main"), path).not.toHaveTextContent(
        /\b(I’m|I’ll|I’ve|I am|I have|my)\b/,
      );
      document.body.innerHTML = "";
    }
  });
});

describe("Navigation and footer", () => {
  it("lists the services menu, then the other pages, then Contact", () => {
    mount();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav.querySelectorAll("a")).toHaveLength(8);
    expect(
      within(nav)
        .getAllByRole("link")
        .map((link) => link.textContent.trim()),
    ).toEqual([
      "Home",
      "AI & Automation",
      "Software",
      "Websites",
      "Our Work",
      "About",
      "FAQs",
      "Contact",
    ]);
    expect(within(nav).getByRole("link", { name: "Our Work" })).toHaveAttribute(
      "href",
      "/examples",
    );
  });

  it("shows location, privacy, email and WhatsApp in the footer", () => {
    mount();
    const footer = screen.getByLabelText("Site footer");
    expect(
      within(footer)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(["#main", "/privacy", "mailto:info@clairetech.uk", "https://wa.me/447514227397"]);
    expect(footer.querySelector(".footer-caption")).toHaveTextContent(
      "AI & Automation, Custom Software & Websites.",
    );
    expect(footer.querySelector(".footer-regions")).toHaveTextContent(
      "Serving Greater Manchester, the North and the whole of the UK.",
    );
    expect(footer.querySelector(".footer-info")).toHaveTextContent("Manchester, UK");
  });

  it("opens and closes the menu, including with Escape", () => {
    mount();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    expect(screen.getByRole("button", { name: /Close/ })).toHaveAttribute("aria-expanded", "true");
    expect(nav).toHaveClass("is-open");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    expect(nav).not.toHaveClass("is-open");
  });

  it("navigates inside the app without a browser reload", () => {
    mount("/");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const pushState = vi.spyOn(history, "pushState");
    fireEvent.click(within(nav).getByRole("link", { name: "Websites" }));
    expect(pushState).toHaveBeenCalled();
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Business websites");
  });

  it.each(["/ai-consultancy", "/applications", "/websites"])(
    "highlights the Services menu on %s",
    (path) => {
      mount(path);
      expect(document.querySelector(".services-menu")).toHaveClass("is-current");
    },
  );

  it.each(["/", "/examples", "/about", "/contact"])(
    "leaves the Services menu plain on %s",
    (path) => {
      mount(path);
      expect(document.querySelector(".services-menu")).not.toHaveClass("is-current");
    },
  );

  it("redirects the old Solutions address to the software page", () => {
    mount("/solutions");
    expect(location.pathname).toBe("/applications");
  });
});

describe("AI & Automation page", () => {
  it("shows the readiness review, hourly rate and six topics", () => {
    mount("/ai-consultancy");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "AI and automation for small organisations",
    );
    expect(document.getElementById("readiness")).toHaveTextContent("£295");
    expect(document.getElementById("rate")).toHaveTextContent("£65 an hour");
    expect(
      within(document.getElementById("rate")).getByRole("link", { name: /compare/i }),
    ).toHaveAttribute("href", "/ai-consultancy-cost#our-prices");
    expect(document.querySelectorAll("#consultancy-topics .feature-card")).toHaveLength(6);
    expect(screen.queryByRole("link", { name: "Book a free 30-minute call" })).toBeNull();
  });

  it("shows the session steps as a workflow card in the same style as the home page", () => {
    mount("/ai-consultancy");
    const card = screen
      .getByRole("heading", { name: "How a session works" })
      .closest(".workflow-card");
    const circuit = within(card).getByRole("region", { name: "How an hourly session works" });
    expect(within(circuit).getAllByRole("listitem")).toHaveLength(3);
    expect(card.querySelectorAll(".workflow-circuit-connector .ai-map-spark")).toHaveLength(2);
    const connectors = card.querySelectorAll(".workflow-circuit-connector");
    expect(connectors).toHaveLength(2);
    connectors.forEach((connector) => {
      expect(connector).toHaveClass("is-paired");
      expect(connector.querySelectorAll(".ai-map-segment")).toHaveLength(2);
    });
    expect(screen.queryByRole("heading", { name: /Example workflow/i })).toBeNull();
  });

  it("preselects the readiness review on the enquiry form", () => {
    mount("/ai-consultancy");
    fireEvent.click(screen.getByRole("link", { name: "Book a Readiness Review" }));
    expect(location.hash).toBe("#readiness");
    expect(screen.getByText("Enquiring about AI Readiness Review")).toBeInTheDocument();
  });
});

describe("AI consultancy pricing guide", () => {
  it("compares the hourly session, review and quoted work with relevant enquiry links", () => {
    mount("/ai-consultancy-cost");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "How much does AI consultancy cost in the UK?",
    );
    expect(document.querySelector(".cost-guide-hero .heading-line-accent")).toHaveTextContent(
      "cost in the UK?",
    );
    expect(document.querySelector(".cost-guide-hero img")).toHaveAttribute(
      "src",
      "/assets/img/heroes/ai-consultancy-cost.webp",
    );
    expect(screen.getByRole("heading", { name: /£65 an hour/ })).toBeVisible();
    expect(screen.getByRole("heading", { name: /£295 for an AI Readiness Review/ })).toBeVisible();
    expect(screen.getByRole("heading", { name: /written quote for a pilot/ })).toBeVisible();
    expect(screen.getByRole("link", { name: "enquire about a session" })).toHaveAttribute(
      "href",
      "/contact#consultancy",
    );
    expect(screen.getByRole("link", { name: "enquire about a Readiness Review" })).toHaveAttribute(
      "href",
      "/contact#readiness",
    );
  });
});

describe("Websites page", () => {
  it("shows each plan once, with price, features and an enquiry link", () => {
    mount("/websites");
    expect(screen.queryByRole("table")).toBeNull();
    const plans = document.querySelectorAll("#monthly-plans .plan-card");
    expect(plans).toHaveLength(3);
    expect([...plans].map((plan) => plan.querySelector(".price-amount").textContent)).toEqual([
      "£29",
      "£59",
      "£99",
    ]);
    expect(within(plans[1]).getByText("Most popular")).toBeInTheDocument();
    expect(document.querySelectorAll("#fixed-price .plan-card")).toHaveLength(3);
  });

  it("shows ecommerce as a scoped paid add-on to hosted WordPress", () => {
    mount("/websites");
    const wordpressPlan = [...document.querySelectorAll("#fixed-price .plan-card")].find((plan) =>
      within(plan).queryByRole("heading", { name: "Hosted WordPress website" }),
    );
    expect(wordpressPlan).toBeDefined();
    expect(
      within(wordpressPlan).getByText("Contact form and three email accounts"),
    ).toBeInTheDocument();
    expect(
      within(wordpressPlan).getByText(
        "Need an online store? WooCommerce setup or Shopify integration is available as a paid add-on, scoped to your needs.",
      ),
    ).toBeInTheDocument();
    expect(
      within(wordpressPlan).getByText(
        "Need an online store? WooCommerce setup or Shopify integration is available as a paid add-on, scoped to your needs.",
      ),
    ).toHaveClass("is-prominent");
    expect(within(wordpressPlan).queryByText("One year of hosting")).toBeNull();
    expect(wordpressPlan.querySelector(".price-line")).toHaveTextContent(
      "including one year of hosting",
    );
  });

  it("shows the plans in full on desktop, with no toggle controls", () => {
    mount("/websites");
    expect(document.querySelector("main details")).toBeNull();
    document.querySelectorAll(".plan-card .checklist").forEach((list) => {
      expect(list).toBeVisible();
    });
  });

  it.each([
    ["Choose Essentials", "#essentials", "Website Essentials"],
    ["Choose Business", "#business", "Website Business"],
    ["Choose AI Website", "#ai-website", "AI Website"],
    ["Choose hosted", "#static-hosted", "Simple five-page website"],
    ["Choose hosted WordPress", "#wordpress-hosted", "Hosted WordPress website"],
    ["Choose self-hosted", "#static-self-hosted", "Simple five-page website"],
  ])("preselects the website enquiry for %s", async (link, hash, option) => {
    mount("/websites");
    fireEvent.click(screen.getByRole("link", { name: link, exact: true }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe(hash);
    expect(screen.getByLabelText("We’re interested in")).toHaveValue("A website");
    expect(screen.getByText("Enquiring about " + option)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Your name" })).toHaveFocus());
  });
});

describe("Software page", () => {
  it("leads with three packages, each with a price line, steps and a checklist", () => {
    mount("/applications");
    const cards = document.querySelectorAll("#applications .plan-card");
    expect([...cards].map((card) => card.querySelector("h3").textContent.trim())).toEqual([
      "Workflow automation",
      "AI Pilot",
      "Web application",
    ]);
    cards.forEach((card) => {
      expect(card.querySelector(".price-quote")).toHaveTextContent("Quoted after scoping");
      expect(card.querySelectorAll(".plan-steps li")).toHaveLength(3);
      expect(card.querySelector(".checklist")).toBeVisible();
      expect(card.querySelector(".card-tag")).toBeNull();
    });
  });

  it("shows the specialist services with working enquiry links", () => {
    mount("/applications");
    for (const [title, action, href] of [
      ["AI-built app review", "Ask about a review", "/contact#ai-review"],
      ["Modernisation and support", "Ask about modernising", "/contact#modernise"],
      ["Private AI and integrations", "Ask about private AI", "/contact#private-ai"],
      ["Desktop applications", "Ask about desktop software", "/contact#desktop-app"],
    ]) {
      const card = screen.getByRole("heading", { name: title }).closest("article");
      expect(within(card).getByRole("link", { name: action })).toHaveAttribute("href", href);
    }
  });

  it.each([
    ["Discuss automation", "#automation", "Workflow automation"],
    ["Choose the AI Pilot", "#pilot", "AI Pilot"],
    ["Ask about desktop software", "#desktop-app", "Desktop application"],
    ["Ask about a review", "#ai-review", "AI-built app review"],
  ])("carries %s into the matching form selection", (link, hash, option) => {
    mount("/applications");
    fireEvent.click(screen.getByRole("link", { name: link }));
    expect(location.hash).toBe(hash);
    expect(screen.getByText("Enquiring about " + option)).toBeInTheDocument();
  });

  it("includes one email account in the £199 hosted website package", () => {
    mount("/websites");
    const hostedPlan = [...document.querySelectorAll("#fixed-price .plan-card")].find(
      (plan) => plan.querySelector(".price-amount")?.textContent === "£199",
    );
    expect(hostedPlan).toBeDefined();
    expect(within(hostedPlan).getByText("Contact form and one email account")).toBeInTheDocument();
    expect(
      within(hostedPlan).getByText(
        "Ongoing site management, post-launch changes and additional email accounts are excluded",
      ),
    ).toBeInTheDocument();
    expect(within(hostedPlan).queryByText("One year of hosting")).toBeNull();
    expect(hostedPlan.querySelector(".price-line")).toHaveTextContent(
      "including one year of hosting",
    );
  });
});

describe("Our Work page", () => {
  it("separates software demos from website examples", () => {
    mount("/examples");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Our work & live demos");
    const demos = document.querySelectorAll("#software-demos .example-card");
    expect([...demos].map((card) => card.querySelector("h3").textContent)).toEqual([
      "Manchester Air Pollution Tracker",
      "ClaireBet Horse Racing",
      "TSS Support request portal",
      "SWAPI Explorer",
    ]);
    for (const card of demos) {
      expect(card.firstElementChild).toHaveClass("example-card-head");
      expect(card.firstElementChild.nextElementSibling).toHaveClass("example-card-image");
    }
    expect([...demos].map((card) => within(card).getAllByRole("listitem").length)).toEqual([
      3, 3, 3, 3,
    ]);
    expect(document.querySelector("#software-demos .example-grid")).toHaveAttribute(
      "data-columns",
      "4",
    );
    expect(document.querySelectorAll("#website-examples .example-card")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Open portal" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Open portal" })).toHaveAttribute(
      "href",
      "https://paddymacmac.github.io/techsavvy-tickets/demo",
    );
    expect(screen.getByRole("link", { name: "Open tracker" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/mapt/",
    );
    expect(
      screen.getByRole("img", {
        name: "Manchester Air Pollution Tracker hero asking how clean Manchester’s roadside air is",
      }),
    ).toHaveAttribute("src", "/assets/img/project-mapt-hero.webp");
    expect(within(demos[1]).getByRole("link", { name: "Open ClaireBet" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/clairebet",
    );
  });

  it("labels the demonstrations as sample data", () => {
    mount("/examples");
    expect(document.getElementById("software-demos")).toHaveTextContent("with sample data");
    const portal = within(document.getElementById("support-request-portal"));
    expect(portal.getByRole("list", { name: "What to try in the demo" })).toHaveTextContent(
      "reply deadlines",
    );
    expect(portal.getByRole("img")).toHaveAttribute("src", "/assets/img/project-tickets.webp");
  });

  it("places the tracker first in the phone disclosures", () => {
    mountPhone("/examples");
    const demos = [...document.querySelectorAll("#software-demos .example-card")];
    expect(demos.map((card) => card.querySelector("summary").textContent)).toEqual([
      "Manchester Air Pollution Tracker",
      "ClaireBet Horse Racing",
      "TSS Support request portal",
      "SWAPI Explorer",
    ]);
    expect(demos.every((card) => card.tagName === "DETAILS" && !card.open)).toBe(true);
    fireEvent.click(within(demos[0]).getByText("Manchester Air Pollution Tracker"));
    expect(demos[0].open).toBe(true);
    expect(within(demos[0]).getByRole("link", { name: "Open tracker" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/mapt/",
    );
    expect(demos[1].querySelector("summary + img")).toHaveAttribute(
      "src",
      "/assets/img/project-youbet.webp",
    );
    fireEvent.click(within(demos[1]).getByText("ClaireBet Horse Racing"));
    expect(demos[1].open).toBe(true);
    expect(within(demos[1]).getByRole("link", { name: "Open ClaireBet" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/clairebet",
    );
  });

  it("shows three website assistant example answers with their sources", () => {
    mount("/examples");
    const cards = document.querySelectorAll(".assistant-card");
    expect(cards).toHaveLength(3);
    expect([...cards].map((card) => card.dataset.tone)).toEqual(["blue", "violet", "amber"]);
    expect(
      [...cards].map((card) => within(card).getAllByRole("link")[0].getAttribute("href")),
    ).toEqual(["/websites", "/ai-consultancy#readiness", "/applications"]);
  });
});

describe("FAQ page", () => {
  it("shows a decorative icon on every question", () => {
    mount("/faqs");
    for (const [question, , , icon] of faqItems) {
      expect(icon).toBeTruthy();
      const button = screen.getByRole("button", { name: question });
      expect(button.querySelector(":scope > .icon")).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("reveals each answer in an associated accessible panel", () => {
    mount("/faqs");
    const control = screen.getByRole("button", {
      name: "Can you redesign our existing website or keep our domain and email?",
    });
    const panel = document.getElementById(control.getAttribute("aria-controls"));
    expect(control).toHaveAttribute("aria-expanded", "false");
    expect(panel).not.toBeVisible();
    expect(panel).toHaveAttribute("aria-labelledby", control.id);
    fireEvent.click(control);
    expect(control).toHaveAttribute("aria-expanded", "true");
    expect(panel).toBeVisible();
    fireEvent.click(control);
    expect(panel).not.toBeVisible();
  });
});

describe("Contact page", () => {
  it("includes the contact hero illustration", () => {
    mount("/contact");
    expect(document.querySelector(".page-hero .hero-scene img")).toHaveAttribute(
      "src",
      "/assets/img/heroes/contact.webp",
    );
  });

  it("shows email and phone in the contact column, then WhatsApp", () => {
    mount("/contact");
    const methods = within(document.querySelector(".contact-methods"));
    expect(methods.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "mailto:info@clairetech.uk",
      "tel:+447514227397",
    ]);
    expect(methods.getByRole("link", { name: "Call us 07514 227397" })).toBeVisible();
    fireEvent.click(methods.getByText("Chat on WhatsApp"));
    const chat = methods.getByRole("form", { name: "WhatsApp chat" });
    expect(chat).toHaveAttribute("action", "https://wa.me/447514227397");
  });

  it("explains what happens next", () => {
    mount("/contact");
    expect(screen.getByRole("heading", { name: "What happens next?", level: 2 })).toBeVisible();
    expect(document.querySelectorAll(".next-steps-list li")).toHaveLength(3);
  });
});
