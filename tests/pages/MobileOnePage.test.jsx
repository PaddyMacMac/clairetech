import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "../../src/App.jsx";
import { mobileSectionIds } from "../../src/routing/mobileSections.js";
import { RouterProvider } from "../../src/routing/Router.jsx";

const mountPhone = (path = "/") => {
  history.replaceState({}, "", path);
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
  render(
    <RouterProvider>
      <App />
    </RouterProvider>,
  );
  return {
    setPhone: (matches) => {
      phone.matches = matches;
      act(() => listeners.forEach((listener) => listener()));
    },
  };
};

describe("Phone one-page navigation", () => {
  it("starts every disclosure closed and preserves user choices when navigating", () => {
    mountPhone();
    const disclosures = [...document.querySelectorAll("main details")];
    expect(disclosures.length).toBeGreaterThan(20);
    disclosures.forEach((disclosure) => expect(disclosure).not.toHaveAttribute("open"));
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    const questions = document.querySelectorAll("#mobile-faqs .accordion-button");
    expect(questions.length).toBeGreaterThan(0);
    questions.forEach((question) => expect(question).toHaveAttribute("aria-expanded", "false"));

    const workflow = within(document.getElementById("mobile-home"))
      .getByText("Example workflows")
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
    fireEvent.click(workflow.querySelector("summary"));
    expect(workflow).not.toHaveAttribute("open");
  });

  it("renders all menu pages once and scrolls to the selected section", async () => {
    mountPhone();
    for (const id of Object.values(mobileSectionIds)) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(document.querySelector("#mobile-home .hero-office-scene img")).toHaveAttribute(
      "src",
      "/assets/img/heroes/solutions.webp",
    );
    for (const [section, image] of Object.entries({
      "mobile-ai-consultancy": "services",
      "mobile-websites": "home",
      "mobile-applications": "packages",
      "mobile-examples": "examples",
      "mobile-about": "about",
      "mobile-faqs": "faqs",
      "mobile-contact": "contact",
    })) {
      expect(document.querySelector(`#${section} .hero-office-scene img`)).toHaveAttribute(
        "src",
        `/assets/img/heroes/${image}.webp`,
      );
    }
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    const navigation = screen.getByRole("navigation", { name: "Main navigation" });
    fireEvent.click(screen.getByRole("button", { name: /Menu/ }));
    fireEvent.click(within(navigation).getByText("Services"));
    fireEvent.click(within(navigation).getByRole("link", { name: "Websites" }));
    expect(location.pathname).toBe("/websites");
    expect(screen.getByRole("button", { name: /Menu/ })).toHaveAttribute("aria-expanded", "false");
    await waitFor(() =>
      expect(document.getElementById("mobile-websites").scrollIntoView).toHaveBeenCalled(),
    );
    expect(document.getElementById("mobile-websites")).toHaveTextContent(
      "Website design and hosting",
    );
    expect(document.querySelector("#mobile-about .page-hero")).toHaveTextContent(
      "Technology that works. Less admin. More impact.",
    );
  });

  it("preserves contact selections and scrolls to the enquiry field", async () => {
    mountPhone();
    const home = document.getElementById("mobile-home");
    fireEvent.click(within(home).getByRole("link", { name: "Book a free 30-minute call" }));
    expect(location.pathname).toBe("/contact");
    expect(location.hash).toBe("#intro");
    expect(screen.getByLabelText("We’re interested in")).toHaveValue("Free 30-minute intro call");
    await waitFor(() => expect(screen.getByLabelText("Your name")).toHaveFocus());
    expect(screen.getByLabelText("Your name").scrollIntoView).toHaveBeenCalled();
  });

  it("shows the contact form without a disclosure on phones", () => {
    mountPhone();
    const formCard = document.querySelector("#mobile-contact .enquiry");
    expect(formCard.tagName).toBe("FORM");
    expect(within(formCard).getByLabelText("Your name")).toBeVisible();
    expect(formCard.querySelector("summary")).not.toBeInTheDocument();
  });

  it("keeps consultancy topics closed until opened on phones", () => {
    mountPhone("/ai-consultancy");
    const section = document.getElementById("consultancy-topics");
    const control = section.querySelector(".consultancy-topics-toggle");
    expect(control).toHaveTextContent("What an AI consultant can help with");
    const disclosure = control.closest("details");
    expect(disclosure).not.toHaveAttribute("open");
    expect(disclosure.querySelectorAll(".consultancy-topics > div")).toHaveLength(6);
    fireEvent.click(control);
    expect(disclosure).toHaveAttribute("open");
    fireEvent.click(control);
    expect(disclosure).not.toHaveAttribute("open");
  });

  it("keeps the consultancy session steps closed until opened on phones", () => {
    mountPhone("/ai-consultancy");
    const section = document.getElementById("rate");
    const control = within(section).getByText("Example Workflows").closest("summary");
    const disclosure = control.closest("details");
    expect(disclosure).not.toHaveAttribute("open");
    expect(
      within(disclosure).getByRole("list", { name: "AI consultancy session steps", hidden: true }),
    ).toBeInTheDocument();
    fireEvent.click(control);
    expect(disclosure).toHaveAttribute("open");
    fireEvent.click(control);
    expect(disclosure).not.toHaveAttribute("open");
  });

  it("shows application support cards and their actions on phones", () => {
    mountPhone("/applications");
    const section = document.getElementById("applications");
    for (const [title, action, href] of [
      ["AI workflow automation", "Ask about automation", "/contact#automation"],
      ["Application modernisation and support", "Ask about modernising", "/contact#modernise"],
      ["Private AI and integrations", "Ask about private AI", "/contact#automation"],
      ["Building an app with AI tools?", "AI consultancy at £65/hour", "/ai-consultancy"],
    ]) {
      const card = within(section).getByRole("heading", { name: title }).closest("article");
      expect(card).toBeVisible();
      expect(within(card).getByRole("link", { name: action })).toHaveAttribute("href", href);
    }
    expect(document.getElementById("automation")).toHaveClass("application-service-card");
  });

  it("opens website assistant answers independently on phones", () => {
    mountPhone("/examples");
    const examples = document.getElementById("mobile-examples");
    const apps = within(examples).getByText("Apps and demos").closest("details");
    const assistant = within(examples).getByText("Try a website assistant").closest("details");
    expect(apps).not.toHaveAttribute("open");
    expect(apps).not.toContainElement(assistant);
    expect(assistant).not.toHaveAttribute("open");
    fireEvent.click(assistant.querySelector("summary"));
    expect(assistant).toHaveAttribute("open");
    expect(apps).not.toHaveAttribute("open");
    const cards = assistant.querySelectorAll(".assistant-question-card");
    expect(cards).toHaveLength(3);
    for (const [index, [source, href]] of [
      ["Website plans", "/websites"],
      ["Readiness Review", "/ai-consultancy#readiness"],
      ["Applications", "/applications"],
    ].entries()) {
      expect(cards[index]).not.toHaveAttribute("open");
      fireEvent.click(cards[index].querySelector("summary"));
      expect(cards[index]).toHaveAttribute("open");
      expect(within(cards[index]).getByRole("link", { name: source })).toHaveAttribute(
        "href",
        href,
      );
    }
    expect([...cards].every((card) => card.hasAttribute("open"))).toBe(true);
    fireEvent.click(cards[0].querySelector("summary"));
    expect(cards[0]).not.toHaveAttribute("open");
    expect(cards[1]).toHaveAttribute("open");
    expect(cards[2]).toHaveAttribute("open");
  });

  it("hides app example content again after each mobile card is closed", () => {
    mountPhone("/examples");
    const examples = document.getElementById("mobile-examples");
    const apps = within(examples).getByText("Apps and demos").closest("details");
    fireEvent.click(apps.querySelector("summary"));
    const cards = [...apps.querySelectorAll(".example-card")];
    expect(cards).toHaveLength(2);
    for (const card of cards) {
      expect(card).not.toHaveAttribute("open");
      fireEvent.click(card.querySelector("summary"));
      expect(card).toHaveAttribute("open");
      expect(card.querySelector(".project-body")).toBeVisible();
    }
    for (const card of cards) {
      fireEvent.click(card.querySelector("summary"));
      expect(card).not.toHaveAttribute("open");
      expect(card.querySelector(".project-body")).not.toBeVisible();
      expect(card.querySelector("img")).not.toBeVisible();
    }
  });

  it("refocuses the form when the same enquiry link is selected again", async () => {
    mountPhone();
    const home = document.getElementById("mobile-home");
    const link = within(home).getByRole("link", { name: "Book a free 30-minute call" });
    fireEvent.click(link);
    const name = screen.getByLabelText("Your name");
    await waitFor(() => expect(name).toHaveFocus());
    name.blur();
    fireEvent.click(link);
    await waitFor(() => expect(name).toHaveFocus());
  });

  it("does not confuse a contact enquiry fragment with another page's section", async () => {
    mountPhone("/contact#readiness");
    const name = screen.getByLabelText("Your name");
    await waitFor(() => expect(name).toHaveFocus());
    await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled());
    expect(vi.mocked(Element.prototype.scrollIntoView).mock.instances).not.toContain(
      document.getElementById("readiness"),
    );
    expect(screen.getByLabelText("We’re interested in")).toHaveValue(
      "AI consultancy or Readiness Review",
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
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Technology that works. Less admin. More impact.",
    );
  });
});
