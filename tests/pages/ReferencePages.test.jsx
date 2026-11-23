import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "../../src/App.jsx";
import { seoRoutes } from "../../src/data/seo.jsx";
import { faqItems } from "../../src/data/siteContent.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";

const mount = (path = "/") => {
  history.replaceState({}, "", path);
  return render(
    <RouterProvider>
      <App />
    </RouterProvider>,
  );
};

describe("Reference redesign", () => {
  it.each(["/ai-consultancy", "/websites", "/applications", "/ai-consultancy-cost"])(
    "does not show the removed VAT price note on %s",
    (path) => {
      mount(path);
      expect(document.querySelector("main")).not.toHaveTextContent(
        "No VAT is added to the prices shown",
      );
    },
  );
  it.each([
    "/",
    "/ai-consultancy",
    "/websites",
    "/applications",
    "/examples",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/ai-consultancy-cost",
    "/unknown-page",
  ])("places the page heading beside its icon on %s", (path) => {
    mount(path);
    const heading = screen.getByRole("heading", { level: 1 });
    const intro = heading.closest(".hero-heading-intro");
    expect(intro.querySelector(".hero-heading-mark .icon svg")).toBeInTheDocument();
    expect(intro.querySelector(".eyebrow")).not.toBeInTheDocument();
    expect(heading.parentElement).toBe(intro);
  });
  it("uses a descriptive, branded homepage browser title", () => {
    mount();
    expect(document.title).toBe(seoRoutes["/"].title);
    expect(document.title).toContain("ClaireTech.uk");
  });
  it("keeps internal page titles descriptive and branded", () => {
    mount("/ai-consultancy");
    expect(document.title).toBe(seoRoutes["/ai-consultancy"].title);
    expect(document.title).toContain("£65");
  });
  it("shows location, privacy, and contact links in the footer", () => {
    mount();
    const header = screen.getByRole("navigation", { name: "Main navigation" });
    expect(header.querySelectorAll("a")).toHaveLength(8);
    expect(within(header).getByRole("link", { name: "Home", exact: true })).toHaveAttribute(
      "href",
      "/",
    );
    expect(within(header).getByText("Services")).toBeInTheDocument();
    expect(within(header).getByRole("link", { name: "Examples" })).toHaveAttribute(
      "href",
      "/examples",
    );
    expect(within(header).getByRole("link", { name: "Contact", exact: true })).toHaveAttribute(
      "href",
      "/contact",
    );
    expect(document.querySelector(".header")).toBeInTheDocument();
    expect(
      within(screen.getByLabelText("Site footer")).queryByRole("navigation"),
    ).not.toBeInTheDocument();
    expect(
      within(header).queryByRole("link", { name: "Discuss a project" }),
    ).not.toBeInTheDocument();
    expect(document.querySelectorAll(".site-footer .footer-row")).toHaveLength(1);
    const footerLinks = within(screen.getByLabelText("Site footer")).getAllByRole("link");
    expect(footerLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/privacy",
      "mailto:info@clairetech.uk",
      "https://wa.me/447514227397",
    ]);
    expect(footerLinks[0]).toHaveAccessibleName("Privacy");
    expect(footerLinks[1]).toHaveAccessibleName("Email ClaireTech");
    expect(footerLinks[2]).toHaveAccessibleName("Chat on WhatsApp");
    expect(screen.getByLabelText("Site footer")).not.toHaveTextContent("No VAT is added");
    expect(document.querySelector(".site-footer .footer-copyright")).toHaveTextContent(
      "© 2026 ClaireTech.uk",
    );
    expect(document.querySelector(".site-footer .footer-info")).toHaveTextContent("Manchester, UK");
    expect(document.querySelector(".site-footer .footer-caption")).toHaveTextContent(
      "AI Consultancy, Software Development, Web Design & Hosting.",
    );
  });
  it("shows email, phone and WhatsApp in the contact column in order", () => {
    mount("/contact");
    const contactMethods = within(document.querySelector(".contact-information .contact-methods"));
    const links = contactMethods.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "mailto:info@clairetech.uk",
      "tel:+447514227397",
    ]);
    expect(links[1]).toHaveAccessibleName("Call us +44 7514 227397");
    links.forEach((link) => expect(link.querySelector(".contact-method-arrow")).toBeNull());
    fireEvent.click(contactMethods.getByText("Chat on WhatsApp"));
    const chat = contactMethods.getByRole("form", { name: "WhatsApp chat" });
    expect(chat).toHaveAttribute("action", "https://wa.me/447514227397");
    const message = within(chat).getByRole("textbox", { name: "WhatsApp message" });
    expect(message.tagName).toBe("TEXTAREA");
    expect(message).toHaveAttribute("name", "text");
    expect(message).toHaveAttribute("rows", "5");
    expect(within(chat).getByRole("button", { name: "Continue in WhatsApp" })).toHaveClass(
      "button",
    );
    expect(document.querySelector(".next-steps-heading .icon-box svg")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "What happens next?", level: 2 }),
    ).toBeInTheDocument();
    const heroCopy = document.querySelector(".page-hero-copy > p");
    expect(heroCopy).toHaveTextContent(
      "Ask about website design, hosting, AI consultancy or custom software. We aim to reply within one working day.",
    );
    expect(document.querySelector(".page-hero-copy")).not.toHaveTextContent("Manchester, UK");
    expect(document.querySelector(".page-hero-copy")).not.toHaveTextContent(
      "Working with businesses across the UK",
    );
    expect(
      within(document.querySelector(".enquiry")).getByRole("heading", {
        name: "Contact ClaireTech.uk",
        level: 2,
      }),
    ).toBeInTheDocument();
    expect(
      within(document.querySelector(".contact-information")).queryByRole("heading", {
        name: "Contact ClaireTech.uk",
      }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Send an enquiry" })).not.toBeInTheDocument();
    expect(document.querySelector(".enquiry")).toHaveClass("card");
  });
  it.each([
    "/",
    "/ai-consultancy",
    "/websites",
    "/applications",
    "/examples",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/missing",
  ])("renders the %s page with reference branding and complete action icons", (path) => {
    mount(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.querySelector(".brandmark img").getAttribute("src").split("?")[0]).toBe(
      "/assets/img/brandmark.svg",
    );
    expect(document.querySelector(".brand-wordmark small")).toHaveTextContent(
      "AI CONSULTANCY · WEBSITES · APPS",
    );
    document
      .querySelectorAll("main .button, main .text-link, .nav-link, .site-button")
      .forEach((action) => {
        expect(action.querySelector(".icon svg")).not.toBeNull();
      });
    document
      .querySelectorAll('input:not([name="website"]), textarea')
      .forEach((field) => expect(field).toHaveClass("form-control"));
    document
      .querySelectorAll("select")
      .forEach((field) => expect(field).toHaveClass("form-select"));
  });
  it("shows the About page's working approach and example", () => {
    mount("/about");
    expect(
      screen.getByRole("heading", { name: "Engineering experience grounded in delivery" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Explore the examples" })).not.toBeInTheDocument();
  });
  it("opens monthly and fixed-price packages by default", () => {
    mount("/websites");
    const comparison = within(screen.getByRole("table", { name: "Compare monthly website plans" }));
    expect(comparison.getByText("£29")).toBeInTheDocument();
    expect(comparison.getByText("£59")).toBeInTheDocument();
    expect(comparison.getByText("£99")).toBeInTheDocument();
    expect(document.querySelector(".client-plan-cards h3")).toHaveTextContent("Website Business");
    const fixed = document.getElementById("fixed-price");
    expect(fixed.open).toBe(true);
    expect(fixed.querySelectorAll(".package-graphic")).toHaveLength(0);
    expect(within(fixed).getByText("£149")).toBeInTheDocument();
  });
  it.each([
    ["Choose Essentials", "#essentials", "Website Essentials"],
    ["Choose Business", "#business", "Website Business"],
    ["Choose AI Website", "#ai-website", "AI Website"],
    ["Choose hosted", "#static-hosted", "Simple five-page website (hosted)"],
    ["Choose hosted WordPress", "#wordpress-hosted", "Hosted WordPress website"],
    ["Choose self-hosted", "#static-self-hosted", "Simple five-page website (self-hosted)"],
  ])(
    "focuses the name field and preselects the website enquiry for %s",
    async (link, hash, option) => {
      mount("/websites");
      const group =
        hash.startsWith("#static") || hash === "#wordpress-hosted"
          ? document.getElementById("fixed-price")
          : document.querySelector(".client-plan-comparison");
      if (group.tagName === "DETAILS") group.open = true;
      fireEvent.click(within(group).getByRole("link", { name: link, exact: true }));
      expect(location.pathname).toBe("/contact");
      expect(location.hash).toBe(hash);
      expect(screen.getByLabelText("We’re interested in")).toHaveValue("A website");
      expect(screen.getByText("Enquiring about " + option)).toBeInTheDocument();
      await waitFor(() => expect(screen.getByRole("textbox", { name: "Your name" })).toHaveFocus());
    },
  );
  it("shows quoted pricing for all three application packages", () => {
    mount("/applications");
    expect(screen.getAllByText("Quoted after scoping")).toHaveLength(3);
  });
  it.each(["/websites", "/applications"])(
    "keeps package descriptions in the card body on %s",
    (path) => {
      mount(path);
      document.querySelectorAll(".package").forEach((card) => {
        expect(card.querySelector(".package-header .package-audience")).toBeNull();
        expect(card.querySelector(":scope > .package-audience")).toBeInTheDocument();
        expect(
          card
            .querySelector(":scope > .package-audience")
            .compareDocumentPosition(card.querySelector(":scope > .package-price")) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      });
    },
  );
  it("redirects the old Solutions route to application automation", () => {
    mount("/solutions");
    expect(location.pathname).toBe("/applications");
    expect(location.hash).toBe("#automation");
    expect(document.getElementById("automation")).toBeInTheDocument();
  });
  it("groups the six consultancy topics in an open desktop disclosure", () => {
    mount("/ai-consultancy");
    const section = document.getElementById("consultancy-topics");
    const control = within(section).getByText("What an AI consultant can help with");
    const disclosure = control.closest("details");
    expect(control.tagName).toBe("SUMMARY");
    expect(disclosure).toHaveAttribute("open");
    expect(disclosure.querySelectorAll(".consultancy-topics > div")).toHaveLength(6);
    fireEvent.click(control);
    expect(disclosure).not.toHaveAttribute("open");
    fireEvent.click(control);
    expect(disclosure).toHaveAttribute("open");
  });
  it("shows application support cards and their actions on desktop", () => {
    mount("/applications");
    for (const [title, action, href] of [
      ["AI workflow automation", "Ask about automation", "/contact#automation"],
      ["Application modernisation and support", "Ask about modernising", "/contact#modernise"],
      ["Private AI and integrations", "Ask about private AI", "/contact#automation"],
      ["Building an app with AI tools?", "AI consultancy at £65/hour", "/ai-consultancy"],
    ]) {
      const card = screen.getByRole("heading", { name: title }).closest("article");
      expect(card).toBeVisible();
      expect(within(card).getByRole("link", { name: action })).toHaveAttribute("href", href);
    }
  });
  it("uses the same button styling and an AI icon for the website assistant disclosure", () => {
    mount("/examples");
    const summary = screen.getByText("Try a website assistant").closest("summary");
    expect(summary).toHaveClass("site-button");
    expect(summary.querySelector(".icon svg")).toBeInTheDocument();
    expect(summary.parentElement).toHaveAttribute("open");
    fireEvent.click(summary);
    expect(summary.parentElement).not.toHaveAttribute("open");
  });
  it("displays assistant answers in independently collapsible package cards", () => {
    mount("/examples");
    const assistant = screen.getByText("Try a website assistant").closest("details");
    const cards = assistant.querySelectorAll(".assistant-question-card");
    expect(cards).toHaveLength(3);
    for (const [index, [source, href]] of [
      ["Website plans", "/websites"],
      ["Readiness Review", "/ai-consultancy#readiness"],
      ["Applications", "/applications"],
    ].entries()) {
      expect(cards[index]).toHaveClass("package", "card-disclosure");
      expect(cards[index]).toHaveAttribute("open");
      expect(cards[index].querySelector(".package-heading .icon-box svg")).toBeInTheDocument();
      expect(within(cards[index]).getByText("Example answer")).toBeVisible();
      expect(within(cards[index]).getByRole("link", { name: source })).toHaveAttribute(
        "href",
        href,
      );
    }
    fireEvent.click(cards[0].querySelector("summary"));
    expect(cards[0]).not.toHaveAttribute("open");
    expect(cards[1]).toHaveAttribute("open");
    expect(cards[2]).toHaveAttribute("open");
    fireEvent.click(cards[0].querySelector("summary"));
    expect(cards[0]).toHaveAttribute("open");
  });
  it("shows the three AI consultancy steps with animated connectors", () => {
    mount("/ai-consultancy");
    const workflow = screen.getByText("How a session works").closest("details");
    const list = within(workflow).getByRole("list", { name: "AI consultancy session steps" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((row) => row.querySelector(".workflow-circuit-label").textContent),
    ).toEqual(["01 / Book", "02 / Work together", "03 / Leave with a plan"]);
    expect(list.querySelectorAll(".ai-map-vector-pulse")).toHaveLength(2);
    const control = workflow.querySelector("summary");
    expect(control).toHaveClass("site-button");
    expect(workflow).toHaveAttribute("open");
    fireEvent.click(control);
    expect(workflow).not.toHaveAttribute("open");
    fireEvent.click(control);
    expect(workflow).toHaveAttribute("open");
  });
  it("groups the website and applications links as paired actions", () => {
    mount("/ai-consultancy");
    const websites = screen.getByRole("link", { name: "Compare website packages" });
    const applications = screen.getByRole("link", { name: "See applications" });
    expect(websites.parentElement).toHaveClass("paired-actions");
    expect(applications.parentElement).toBe(websites.parentElement);
    expect(websites).toHaveAttribute("href", "/websites");
    expect(applications).toHaveAttribute("href", "/applications");
  });
  it("shows the hourly AI consultancy rate on the home page", () => {
    mount("/");
    expect(screen.getAllByText(/£65/).length).toBeGreaterThan(0);
  });
  it("opens and closes the example workflows card", () => {
    mount("/");
    const control = screen.getByText("Example workflows").closest("summary");
    expect(control).toHaveClass("site-button");
    const card = control.parentElement;
    expect(card).toHaveAttribute("open");
    fireEvent.click(control);
    expect(card).not.toHaveAttribute("open");
    fireEvent.click(control);
    expect(card).toHaveAttribute("open");
  });
  it.each(["/ai-consultancy", "/about"])("does not show a free-call button on %s", (path) => {
    mount(path);
    expect(
      screen.queryByRole("link", { name: "Book a free 30-minute call" }),
    ).not.toBeInTheDocument();
  });
  it("opens the free-call enquiry at the name field", async () => {
    mount("/");
    const hero = within(screen.getByRole("heading", { level: 1 }).closest("section"));
    expect(
      hero.queryByRole("link", { name: "Book a free 30-minute call" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Book a free 30-minute call" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#intro");
    expect([...document.querySelectorAll('[aria-current="page"]')]).toEqual([
      screen.getByRole("link", { name: "Contact", exact: true }),
    ]);
    const nameField = screen.getByRole("textbox", { name: "Your name" });
    await waitFor(() => expect(nameField).toHaveFocus());
    expect(nameField.scrollIntoView).toHaveBeenCalledWith({ block: "center", behavior: "instant" });
  });
  it("carries a package enquiry into the matching form selection", () => {
    mount("/applications");
    fireEvent.click(screen.getByRole("link", { name: "Choose the AI Pilot" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#pilot");
    expect(screen.getByLabelText("We’re interested in")).toHaveValue("An application or AI pilot");
  });
  it("opens and closes the reference menu, including Escape", () => {
    mount();
    const menuButton = screen.getByRole("button", { name: /Menu/ });
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    expect(menuButton).toHaveAttribute("type", "button");
    fireEvent.click(menuButton);
    expect(screen.getByRole("button", { name: /Close/ })).toHaveAttribute("aria-expanded", "true");
    expect(navigation).toHaveClass("show");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    expect(navigation).not.toHaveClass("show");
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(within(navigation).getByText("Services"));
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", {
        name: "Websites",
      }),
    );
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
  });
  it("uses the same routed content on mobile and navigates home from the menu", () => {
    mount("/about");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "A Manchester software studio",
    );
    expect(screen.queryByRole("link", { name: "Call ClaireTech" })).not.toBeInTheDocument();
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(within(navigation).getByRole("link", { name: "Home", exact: true }));
    expect(location.pathname).toBe("/");
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
  });
  it("navigates desktop links inside the app without a browser reload", () => {
    mount("/");
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(within(navigation).getByText("Services"));
    const link = within(navigation).getByRole("link", { name: /Websites/ });
    const pushState = vi.spyOn(history, "pushState");
    expect(link).toHaveAttribute("href", "/websites");
    fireEvent.click(link);
    expect(pushState).toHaveBeenCalled();
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Website design and hosting",
    );
  });
  it("shows a decorative icon on every FAQ question", () => {
    mount("/faqs");
    for (const [question, , , icon] of faqItems) {
      expect(icon).toBeTruthy();
      const button = screen.getByRole("button", { name: question });
      expect(button.querySelector(":scope > .icon")).toHaveAttribute("aria-hidden", "true");
      expect(button.querySelector(":scope > .icon svg")).toBeInTheDocument();
    }
  });
  it("reveals the selected FAQ answer with an associated accessible panel", () => {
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
    expect(control).toHaveAttribute("aria-expanded", "false");
    expect(panel).not.toBeVisible();
  });
});
