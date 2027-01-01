import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { seoRoutes } from "../../src/seo/seo.ts";
import { faqItems } from "../../src/shared/siteContent.ts";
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
      "AI · SOFTWARE · WEBSITES",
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

  it.each([...allPaths, "/missing"])("has at most one main action per section on %s", (path) => {
    mount(path);
    for (const button of document.querySelectorAll(".button")) {
      expect(["button", "button button-primary"], button.textContent).toContain(button.className);
    }
    for (const section of document.querySelectorAll("section")) {
      const primary = [...section.querySelectorAll(".button-primary")].filter(
        (button) => button.closest("section") === section,
      );
      expect(primary.length, section.id || section.className).toBeLessThanOrEqual(1);
    }
  });

  it.each([...allPaths, "/missing"])(
    "never limits the audience to small organisations on %s",
    (path) => {
      mount(path);
      // Any size of organisation is welcome, so the copy never says "small" or "SMEs".
      expect(document.body.textContent).not.toMatch(/\bsmall\b|\bSMEs?\b/i);
    },
  );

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
    expect(nav.querySelectorAll("a")).toHaveLength(9);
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
      "Areas",
      "Contact",
    ]);
    expect(within(nav).getByRole("link", { name: "Our Work" })).toHaveAttribute(
      "href",
      "/examples",
    );
  });

  it("lists every page, the contact routes, location and privacy in the footer", () => {
    mount();
    const footer = screen.getByLabelText("Site footer");
    const hrefs = (name) =>
      within(within(footer).getByRole("navigation", { name }))
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));
    expect(hrefs("Services")).toEqual([
      "/ai-consultancy",
      "/applications",
      "/websites",
      "/ai-consultancy-cost",
    ]);
    expect(hrefs("Company")).toEqual(["/examples", "/about", "/faqs", "/manchester"]);
    expect(
      within(footer.querySelector(".footer-contact")).getByRole("link", { name: "Contact" }),
    ).toHaveAttribute("href", "/contact");
    expect(within(footer).getByRole("link", { name: /info@clairetech\.uk/ })).toHaveAttribute(
      "href",
      "mailto:info@clairetech.uk",
    );
    expect(within(footer).getByRole("link", { name: /07514 227397/ })).toHaveAttribute(
      "href",
      "tel:+447514227397",
    );
    expect(within(footer).getByRole("link", { name: /Chat on WhatsApp/ })).toHaveAttribute(
      "href",
      "https://wa.me/447514227397",
    );
    expect(within(footer).getByRole("link", { name: "Privacy notice" })).toHaveAttribute(
      "href",
      "/privacy",
    );
    expect(within(footer).getByRole("link", { name: /Back to top/ })).toHaveAttribute(
      "href",
      "#main",
    );
    expect(footer.querySelector(".footer-caption")).toHaveTextContent(
      "AI, Custom Software & Websites.",
    );
    expect(footer.querySelector(".footer-regions")).toHaveTextContent(
      "Serving Greater Manchester, the North and the whole of the UK.",
    );
    expect(footer.querySelector(".footer-info")).toHaveTextContent("Manchester, UK");
  });

  it("makes Contact the main action in the header", () => {
    mount();
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).getByRole("link", { name: "Contact" })).toHaveClass("nav-link-cta");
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
  it("shows two clear first steps and three focused areas of support", () => {
    mount("/ai-consultancy");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "AI and automation that saves your team time",
    );
    expect(document.getElementById("readiness")).toHaveTextContent("£295");
    expect(document.getElementById("rate")).toHaveTextContent("£65");
    expect(document.getElementById("rate")).toHaveTextContent("per hour");
    expect(document.querySelectorAll("#start-here .price-note")).toHaveLength(2);
    expect(
      [...document.querySelectorAll("#start-here .price-note")].every(
        (note) => note.textContent === "VAT included",
      ),
    ).toBe(true);
    expect(document.querySelectorAll("#consultancy-topics .feature-card")).toHaveLength(3);
    expect(document.querySelector("#start-here .section-note")).toBeNull();
    expect(document.querySelector("#start-here")).not.toHaveTextContent("credited against");
    expect(document.getElementById("consultancy-topics")).toHaveClass("band-alt");
    const safeguards = document.querySelectorAll("#responsible-ai .feature-card");
    expect(safeguards).toHaveLength(4);
    expect(safeguards[0]).toHaveTextContent("People approve important actions");
    safeguards.forEach((card) => expect(card.querySelector(".icon-box .icon")).toBeInTheDocument());
    expect(screen.getByRole("link", { name: "Book a session" })).toHaveAttribute(
      "href",
      "/contact#consultancy",
    );
  });

  it("links the published prices directly to their relevant offer cards", () => {
    mount("/ai-consultancy");
    expect(document.getElementById("readiness").tagName).toBe("ARTICLE");
    expect(document.getElementById("rate").tagName).toBe("ARTICLE");
    expect(document.getElementById("readiness")).toHaveAttribute("data-tone", "blue");
    expect(document.getElementById("rate")).toHaveAttribute("data-tone", "violet");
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
      "/assets/img/heroes/packages.webp",
    );
    expect(document.querySelectorAll(".cost-option")).toHaveLength(3);
    expect(document.querySelectorAll(".cost-guide-checklist li")).toHaveLength(3);
    for (const heading of document.querySelectorAll(".cost-option-heading")) {
      expect(heading.querySelector(".icon-box .icon svg")).toBeInTheDocument();
    }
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
    expect(
      [...document.querySelectorAll("#monthly-plans .price-note")].map((note) => note.textContent),
    ).toEqual(["VAT included", "VAT included", "VAT included"]);
    expect(document.querySelectorAll("#monthly-plans .section-note")).toHaveLength(0);
    expect(within(plans[1]).getByText("Most popular")).toBeInTheDocument();
    expect(document.querySelectorAll("#fixed-price .plan-card")).toHaveLength(3);
    expect(document.querySelectorAll("#fixed-price .section-note")).toHaveLength(0);
  });

  it("makes only the highlighted plan's button the main action", () => {
    mount("/websites");
    const primary = [...document.querySelectorAll("#monthly-plans .button-primary")];
    expect(primary.map((button) => button.textContent.trim())).toEqual(["Choose Business"]);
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

  it("shows the specialist services with working enquiry buttons", () => {
    mount("/applications");
    for (const [id, title, action, href] of [
      ["ai-review", "AI-built app review", "Ask about a review", "/contact#ai-review"],
      ["modernise", "Modernisation and support", "Ask about modernising", "/contact#modernise"],
      ["private-ai", "Private AI and integrations", "Ask about private AI", "/contact#private-ai"],
      ["desktop-app", "Desktop applications", "Ask about desktop software", "/contact#desktop-app"],
    ]) {
      const item = document.getElementById(id);
      expect(item).toHaveClass("feature-card");
      expect(item.querySelector(".icon-box .icon")).toBeInTheDocument();
      expect(within(item).getByRole("heading", { name: title })).toBeInTheDocument();
      const button = within(item).getByRole("link", { name: action });
      expect(button).toHaveAttribute("href", href);
      expect(button).toHaveClass("button");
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
        "Ongoing management, post-launch changes and extra email accounts are not included.",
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
      "VectorBase",
      "SWAPI Explorer",
    ]);
    for (const card of demos) {
      expect(card.tagName).toBe("ARTICLE");
      expect(card.firstElementChild).toHaveClass("example-stage");
      expect(card.querySelector(".browser-window img")).toHaveClass("example-card-image");
    }
    expect([...demos].map((card) => card.querySelector(".example-kind").textContent)).toEqual([
      "Air quality dashboard",
      "Racing form analyser",
      "Customer support portal",
      "AI product search",
      "API data explorer",
    ]);
    expect(
      [...demos].map((card) => card.querySelectorAll(".example-walkthrough li").length),
    ).toEqual([3, 3, 3, 3, 3]);
    const websites = [...document.querySelectorAll("#website-examples .example-card")];
    expect(
      websites.map((card) => card.querySelector(".browser-address").textContent.trim()),
    ).toEqual([
      "idrivegroup.ie",
      "bouncenbeyond.ie",
      "prudentfinancial.ie/environmental-investing/about",
      "renatus.ie",
    ]);
    expect(within(demos[2]).getByRole("link", { name: "Open portal" })).toHaveAttribute(
      "target",
      "_blank",
    );
    expect(within(demos[2]).getByRole("link", { name: "Open portal" })).toHaveAttribute(
      "href",
      "https://paddymacmac.github.io/techsavvy-tickets/demo",
    );
    expect(within(demos[3]).getByRole("link", { name: "Try product search" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/vectorbase/preview.html",
    );
    expect(document.getElementById("vectorbase-ai-search")).toBe(demos[3]);
    expect(screen.getByRole("link", { name: "Open tracker" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/mapt/",
    );
    expect(
      screen.getByRole("img", {
        name: "Manchester Air Pollution Tracker hero asking how clean Manchester’s roadside air is",
      }),
    ).toHaveAttribute("src", "/assets/img/work-mapt.webp");
    expect(within(demos[1]).getByRole("link", { name: "Open ClaireBet" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/clairebet",
    );
  });

  it("links to the single AI search demo instead of repeating its showcase", () => {
    mount("/ai-consultancy");
    expect(screen.queryByRole("heading", { name: "Try AI-powered product search" })).toBeNull();
    expect(
      screen.getByRole("link", { name: "Try the VectorBase product search demo" }),
    ).toHaveAttribute("href", "/examples#vectorbase-ai-search");
  });

  it("frames each screenshot in a browser window that shows the real address", () => {
    mount("/examples");
    for (const card of document.querySelectorAll(".example-card")) {
      const link = card.querySelector(".card-action a");
      const address = link
        .getAttribute("href")
        .replace(/^https:\/\//, "")
        .replace(/\/$/, "");
      expect(card.querySelector(".browser-bar")).toHaveAttribute("aria-hidden", "true");
      expect(card.querySelector(".browser-address")).toHaveTextContent(address);
      expect(card.querySelector(".example-card-image").getAttribute("alt")).not.toBe("");
      expect(["blue", "teal", "navy", "violet", "amber", "swapi", "green", "orange"]).toContain(
        card.dataset.tone,
      );
      const imageLink = card.querySelector(".example-image-link");
      expect(imageLink).toHaveAttribute("href", link.getAttribute("href"));
      expect(imageLink).toHaveAttribute("target", "_blank");
      expect(imageLink).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(screen.queryByText(/Live demo|Live website/)).toBeNull();
  });

  it("labels the demonstrations as sample data", () => {
    mount("/examples");
    expect(document.getElementById("software-demos")).toHaveTextContent("using sample data");
    const portal = within(document.getElementById("support-request-portal"));
    expect(portal.getByRole("list", { name: "What to try in the demo" })).toHaveTextContent(
      "reply deadlines",
    );
    expect(portal.getByRole("img")).toHaveAttribute("src", "/assets/img/work-tickets.webp");
  });

  it("shows all five software demos on phones", () => {
    mountPhone("/examples");
    const demos = [...document.querySelectorAll("#software-demos .example-card")];
    expect(demos.map((card) => card.querySelector("h3").textContent)).toEqual([
      "Manchester Air Pollution Tracker",
      "ClaireBet Horse Racing",
      "TSS Support request portal",
      "VectorBase",
      "SWAPI Explorer",
    ]);
    expect(document.querySelector(".secondary-demo-disclosure")).toBeNull();
    expect(within(demos[1]).getByRole("link", { name: "Open ClaireBet" })).toHaveAttribute(
      "href",
      "https://clairetech.uk/sites/clairebet",
    );
  });
});

describe("FAQ page", () => {
  it("shows a relevant icon on each focused question panel", () => {
    mount("/faqs");
    expect(faqItems).toHaveLength(12);
    const icons = faqItems.map(([, , , icon]) => icon);
    expect(new Set(icons).size).toBe(faqItems.length);
    for (const [question, , , icon] of faqItems) {
      expect(icon).toBeTruthy();
      const button = screen.getByRole("button", { name: question });
      expect(button.querySelector(":scope > .icon svg")).toBeInTheDocument();
    }
  });

  it("reveals each answer in an associated accessible panel", () => {
    mount("/faqs");
    const control = screen.getByRole("button", {
      name: "Can you redesign my site and help with Google visibility?",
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

describe("Areas we serve", () => {
  it("names the area in the heading and lists all ten Greater Manchester boroughs", () => {
    mount("/manchester");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "AI, software & websites for Manchester, the North & the whole UK",
    );
    const boroughs = screen.getByRole("list", { name: "Greater Manchester boroughs we serve" });
    expect(
      within(boroughs)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual([
      "Manchester",
      "Salford",
      "Trafford",
      "Stockport",
      "Tameside",
      "Oldham",
      "Rochdale",
      "Bury",
      "Bolton",
      "Wigan",
    ]);
  });

  it("links each service and covers the North of England", () => {
    mount("/manchester");
    const services = document.getElementById("local-services");
    expect(
      within(services)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(["/ai-consultancy", "/applications", "/websites"]);
    fireEvent.click(screen.getByRole("button", { name: "The North" }));
    const regions = within(screen.getByRole("list", { name: "Regions we serve" }));
    expect(regions.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "North West England",
      "Yorkshire and the Humber",
      "North East England",
    ]);
  });

  it("shows the coverage illustration in the shared page hero", () => {
    mount("/manchester");
    expect(document.querySelector(".page-hero .hero-scene img")).toHaveAttribute(
      "src",
      "/assets/img/heroes/areas-coverage.webp",
    );
    expect(document.querySelector("main .feature-card")).toBeNull();
  });

  it("updates the map selection and service details when a place or region is chosen", () => {
    mount("/manchester");
    const views = within(screen.getByRole("group", { name: "Choose an area to explore" }));
    const coverage = document.getElementById(
      views.getByRole("button", { name: "Greater Manchester" }).getAttribute("aria-controls"),
    );
    expect(coverage).toHaveAttribute("data-tone", "blue");
    expect(views.getByRole("button", { name: "Greater Manchester" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByText(/Our home base/)).toBeVisible();

    const nodes = within(
      screen.getByRole("list", { name: "Greater Manchester boroughs we serve" }),
    );
    fireEvent.click(nodes.getByRole("button", { name: "Bolton" }));
    expect(nodes.getByRole("button", { name: "Bolton" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "Bolton" })).toBeVisible();

    fireEvent.click(views.getByRole("button", { name: "The North" }));
    expect(views.getByRole("button", { name: "The North" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("heading", { name: "North West England" })).toBeVisible();
    expect(coverage).toHaveAttribute("data-tone", "violet");
    fireEvent.click(
      within(screen.getByRole("list", { name: "Regions we serve" })).getByRole("button", {
        name: "North East England",
      }),
    );
    expect(screen.getByText(/in-person workshops by arrangement/)).toBeVisible();

    fireEvent.click(views.getByRole("button", { name: "UK online" }));
    expect(views.getByRole("button", { name: "UK online" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("heading", { name: "The rest of the UK" })).toBeVisible();
    expect(coverage).toHaveAttribute("data-tone", "amber");
    expect(
      screen.getByRole("img", {
        name: "UK online coverage across England, Scotland, Wales and Northern Ireland",
      }),
    ).toBeVisible();
    expect(screen.getByText("Online, with the same prices and a written scope.")).toBeVisible();
    expect(screen.getByText("Online only")).toBeVisible();
  });

  it("is linked from the footer", () => {
    mount("/");
    const footer = screen.getByLabelText("Site footer");
    expect(within(footer).getByRole("link", { name: "Areas we serve" })).toHaveAttribute(
      "href",
      "/manchester",
    );
  });
});

describe("Privacy notice", () => {
  it("explains each source of information, its purpose and lawful basis", () => {
    mount("/privacy");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Privacy notice");
    const uses = document.querySelector(".privacy-uses");
    expect([...uses.querySelectorAll("dt")].map((term) => term.textContent.trim())).toEqual([
      "Enquiry form",
      "Email, phone and WhatsApp",
      "Website chat assistant",
      "Running the website",
    ]);
    for (const answer of uses.querySelectorAll("dd")) {
      expect(answer).toHaveTextContent(/lawful basis/i);
    }
  });

  it("names the providers, cookies, retention, rights and the ICO", () => {
    mount("/privacy");
    const main = document.querySelector("main");
    expect(main).toHaveTextContent("Botpress");
    expect(main).toHaveTextContent("strictly necessary session cookie");
    expect(main).toHaveTextContent("basic server records");
    expect(main).toHaveTextContent("continuity identifier");
    expect(main).toHaveTextContent("no more than 24 months");
    expect(main).toHaveTextContent("last updated on 7 December 2026");
    for (const heading of [
      "Who we are",
      "Cookies and storage",
      "Who we share it with",
      "How long we keep it",
      "Your rights",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument();
    }
    expect(
      screen.getByRole("link", { name: "Information Commissioner’s Office (ICO)" }),
    ).toHaveAttribute("href", "https://ico.org.uk/");
  });

  it("is linked from the enquiry form", () => {
    mount("/contact");
    expect(
      within(document.querySelector(".enquiry")).getByRole("link", { name: "privacy notice" }),
    ).toHaveAttribute("href", "/privacy");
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

  it("shows a compact WhatsApp composer alongside direct contact methods", () => {
    mount("/contact");
    expect(document.querySelector(".enquiry-header").firstElementChild).toHaveClass("icon-box");
    const methods = within(document.querySelector(".contact-methods"));
    expect(methods.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "mailto:info@clairetech.uk",
      "tel:+447514227397",
    ]);
    expect(methods.getByRole("link", { name: "Call us 07514 227397" })).toBeVisible();
    const whatsapp = methods.getByText("Chat on WhatsApp");
    const disclosure = whatsapp.closest("details");
    expect(disclosure).toHaveClass("card");
    expect(disclosure).not.toHaveAttribute("open");
    expect(
      disclosure.querySelector(".whatsapp-chat-head .icon svg.bi-whatsapp"),
    ).toBeInTheDocument();
    fireEvent.click(whatsapp);
    const chat = methods.getByRole("form", { name: "WhatsApp chat" });
    expect(chat).toHaveAttribute("action", "https://wa.me/447514227397");
    expect(within(chat).getByRole("textbox", { name: "WhatsApp message" })).toBeVisible();
    const continueButton = within(chat).getByRole("button", { name: "Continue in WhatsApp" });
    expect(continueButton).toHaveClass("button");
    expect(continueButton).not.toHaveClass("button-primary");
    expect(within(chat).getByText("Your message")).toBeVisible();
  });

  it("keeps the next steps available in a compact disclosure", () => {
    mount("/contact");
    const nextSteps = document.querySelector(".next-steps");
    expect(nextSteps).not.toHaveAttribute("open");
    fireEvent.click(within(nextSteps).getByText("What happens after I enquire?"));
    expect(document.querySelectorAll(".next-steps-list li")).toHaveLength(2);
  });
});
