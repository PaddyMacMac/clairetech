import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "../../src/App.jsx";
import { seoRoutes } from "../../src/data/seo.jsx";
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
    expect(header.querySelectorAll("a")).toHaveLength(9);
    expect(within(header).getByRole("link", { name: "Solutions" })).toHaveAttribute(
      "href",
      "/solutions",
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
      "AI consultancy. Websites that work. Software that fits.",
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
    const chat = contactMethods.getByRole("form", { name: "WhatsApp chat" });
    expect(chat.closest("details")).toHaveAttribute("open");
    expect(chat).toHaveAttribute("action", "https://wa.me/447514227397");
    const message = within(chat).getByRole("textbox", { name: "WhatsApp message" });
    expect(message.tagName).toBe("TEXTAREA");
    expect(message).toHaveAttribute("name", "text");
    expect(message).toHaveAttribute("rows", "5");
    expect(within(chat).getByRole("button", { name: "Continue in WhatsApp" })).toHaveClass(
      "button",
    );
    expect(document.querySelector(".next-steps-heading .icon-box svg")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What happens next?" })).toBeInTheDocument();
    expect(document.querySelector(".contact-information .section-title")).toHaveTextContent(
      "Explore the options.",
    );
    expect(
      screen.getByRole("heading", { name: "Tell us what you have in mind." }),
    ).toBeInTheDocument();
    expect(document.querySelector(".enquiry")).toHaveClass("card");
  });
  it.each([
    "/",
    "/ai-consultancy",
    "/websites",
    "/applications",
    "/portfolio",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/solutions",
    "/missing",
  ])("renders the %s page with reference branding and complete action icons", (path) => {
    mount(path);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.querySelector(".hero-heading-intro .hero-tagline")).toHaveTextContent(/\S/);
    expect(screen.queryByText("READY WHEN YOU ARE") !== null).toBe(path === "/");
    const activeLink = document.querySelector('.nav-link[aria-current="page"]');
    if (activeLink && path !== "/") {
      expect(document.querySelector(".page-hero .eyebrow")).toHaveTextContent(
        activeLink.textContent.trim(),
      );
      expect(document.querySelector(".page-hero .hero-heading-mark svg").outerHTML).toBe(
        activeLink.querySelector("svg").outerHTML,
      );
    }
    expect(document.querySelector(".brandmark img").getAttribute("src").split("?")[0]).toBe(
      "/assets/img/brandmark.svg",
    );
    expect(document.querySelector(".brand-wordmark small")).toHaveTextContent(
      "AI CONSULTANCY · WEBSITES · APPS",
    );
    document.querySelectorAll("main .button, main .text-link, .nav-link").forEach((action) => {
      expect(action.querySelector(".icon svg")).not.toBeNull();
    });
    document
      .querySelectorAll('input:not([name="website"]), textarea')
      .forEach((field) => expect(field).toHaveClass("form-control"));
    document
      .querySelectorAll("select")
      .forEach((field) => expect(field).toHaveClass("form-select"));
  });
  it("presents the About page principles as an infographic", () => {
    mount("/about");
    const principles = screen.getByRole("list", { name: "ClaireTech principles" });
    expect(within(principles).getAllByRole("listitem")).toHaveLength(3);
    expect(principles.parentElement).toHaveClass("workflow-circuit");
    expect(principles.parentElement.querySelectorAll(".workflow-circuit-connector")).toHaveLength(
      2,
    );
    expect(within(principles).getByText(/Build for the long term/)).toBeInTheDocument();
    expect(within(principles).getByText(/Keep control of your data/)).toBeInTheDocument();
    expect(within(principles).getByText(/Prove value before scaling/)).toBeInTheDocument();
  });
  it("shows the three original monthly plans above the three fixed-price packages", () => {
    mount("/websites");
    expect(
      [...document.querySelectorAll(".plan-price strong")].map((price) => price.textContent),
    ).toEqual(["£29", "£59", "£99", "£149", "£199", "£249"]);
    expect(screen.getByText("Most popular")).toBeInTheDocument();
    expect(
      screen.getByText("Post-launch changes and business email are excluded"),
    ).toBeInTheDocument();
  });
  it.each([
    ["Choose Essentials", "#essentials", "Website Essentials (£29/month)"],
    ["Choose Business", "#business", "Website Business (£59/month)"],
    ["Choose AI Website", "#ai-website", "AI Website (£99/month)"],
    ["Choose hosted static", "#static-hosted", "Hosted static website (£199)"],
    ["Choose hosted WordPress", "#wordpress-hosted", "Hosted WordPress website (£249)"],
    ["Choose self-hosted static", "#static-self-hosted", "Self-hosted static website (£149)"],
  ])(
    "focuses the name field and preselects the website enquiry for %s",
    async (link, hash, option) => {
      mount("/websites");
      fireEvent.click(screen.getByRole("link", { name: link }));
      expect(location.pathname).toBe("/contact");
      expect(location.hash).toBe(hash);
      expect(screen.getByLabelText("We’re interested in")).toHaveValue(option);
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
  it("keeps the original four stages and three connectors on the Solutions circuit", () => {
    mount("/solutions");
    const workflow = screen.getByRole("region", { name: "Connected workflow" });
    const list = within(workflow).getByRole("list", { name: "Illustrative enquiry workflow" });
    const rows = within(list).getAllByRole("listitem");
    expect(rows).toHaveLength(4);
    expect(rows[0]).toHaveTextContent("A new enquiry arrives");
    expect(rows[1]).toHaveTextContent("Check & organise the details");
    expect(rows[2]).toHaveTextContent("Prepare a useful first draft");
    expect(rows[3]).toHaveTextContent("A person reviews. Then send.");
    expect(list.querySelectorAll(".workflow-circuit-connector")).toHaveLength(3);
  });
  it("shows the three AI consultancy steps with animated connectors", () => {
    mount("/ai-consultancy");
    const workflow = screen.getByRole("region", { name: "How a session works" });
    const list = within(workflow).getByRole("list", { name: "AI consultancy session steps" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((row) => row.querySelector(".workflow-circuit-label").textContent),
    ).toEqual(["01 / Book", "02 / Work together", "03 / Leave with a plan"]);
    expect(list.querySelectorAll(".ai-map-vector-pulse")).toHaveLength(2);
  });
  it("shows the hourly AI consultancy rate on the home page", () => {
    mount("/");
    expect(screen.getAllByText(/£65/).length).toBeGreaterThan(0);
  });
  it("opens a general enquiry at the name field", async () => {
    mount("/");
    const hero = within(document.querySelector(".hero"));
    fireEvent.click(hero.getByRole("link", { name: "Discuss your project" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#enquiry");
    const nameField = screen.getByRole("textbox", { name: "Your name" });
    await waitFor(() => expect(nameField).toHaveFocus());
    expect(nameField.scrollIntoView).toHaveBeenCalledWith({ block: "center", behavior: "instant" });
  });
  it("carries a package enquiry into the matching form selection", () => {
    mount("/applications");
    fireEvent.click(screen.getByRole("link", { name: "Choose the AI Pilot" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#pilot");
    expect(screen.getByLabelText("We’re interested in")).toHaveValue(
      "AI Pilot (quoted after scoping)",
    );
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
    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", {
        name: "Websites",
      }),
    );
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
  });
  it("uses one-page section navigation on mobile while retaining routed desktop pages", async () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    mount("/about");

    const navigation = document.getElementById("mobile-page-navigation");
    expect(navigation).toHaveAttribute("aria-label", "Page sections");
    const menuButton = screen.getByRole("button", { name: /Menu/ });
    expect(menuButton).toHaveAttribute("aria-controls", "navigation mobile-page-navigation");
    expect(navigation).not.toBeVisible();
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(navigation).toBeVisible();
    const menuLinks = within(navigation).getAllByRole("link");
    expect(menuLinks).toHaveLength(9);
    menuLinks.forEach((link) => expect(link.querySelector(".icon svg")).toBeInTheDocument());
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(document.getElementById("mobile-websites")).toBeInTheDocument();
    expect(document.querySelector("#mobile-about .page-hero .eyebrow")).toHaveTextContent("About");
    expect(document.querySelector("#mobile-about .hero-office-scene img")).toHaveAttribute(
      "alt",
      "A software team collaborating on development and testing",
    );

    fireEvent.click(within(navigation).getByRole("link", { name: "Websites" }));
    expect(location.pathname).toBe("/");
    expect(location.hash).toBe("#mobile-websites");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    const websites = document.getElementById("mobile-websites");
    await waitFor(() => {
      expect(websites.scrollIntoView).toHaveBeenCalled();
    });
    websites.scrollIntoView.mockClear();
    fireEvent.click(menuButton);
    fireEvent.click(within(navigation).getByRole("link", { name: "Websites" }));
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(websites.scrollIntoView).toHaveBeenCalled());
  });
  it("navigates desktop links inside the app without a browser reload", () => {
    mount("/");
    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    const link = within(navigation).getByRole("link", { name: /Websites/ });
    const pushState = vi.spyOn(history, "pushState");
    expect(link).toHaveAttribute("href", "/websites");
    fireEvent.click(link);
    expect(pushState).toHaveBeenCalled();
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Websites that work.");
  });
  it("reveals the selected FAQ answer with an associated accessible panel", () => {
    mount("/faqs");
    const control = screen.getByRole("button", {
      name: "Can you redesign our existing website or keep our domain and email?",
    });
    const panel = document.getElementById(control.getAttribute("aria-controls"));
    expect(panel).not.toBeVisible();
    fireEvent.click(control);
    expect(control).toHaveAttribute("aria-expanded", "true");
    expect(panel).toBeVisible();
    expect(panel).toHaveAttribute("aria-labelledby", control.id);
  });
});
