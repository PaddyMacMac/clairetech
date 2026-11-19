import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App.jsx";
import { RouterProvider } from "../../src/routing/Router.jsx";

const ContactPage = () => (
  <RouterProvider>
    <App />
  </RouterProvider>
);
beforeEach(() => window.history.replaceState({}, "", "/contact"));

const fillOutEnquiry = async () => {
  const user = userEvent.setup();

  await user.type(screen.getByLabelText("Your name"), "Alex Smith");
  await user.type(screen.getByLabelText("Email address"), "alex@example.co.uk");
  await user.selectOptions(
    screen.getByLabelText("We’re interested in"),
    "An application or AI pilot",
  );
  await user.type(screen.getByLabelText("About your project"), "We need a customer portal.");

  return user;
};

describe("ContactPage enquiry form", () => {
  it("starts open on desktop and can be collapsed and reopened", () => {
    render(<ContactPage />);
    const card = document.querySelector(".enquiry");
    expect(card).toHaveAttribute("open");
    fireEvent.click(card.querySelector("summary"));
    expect(card).not.toHaveAttribute("open");
    fireEvent.click(card.querySelector("summary"));
    expect(card).toHaveAttribute("open");
  });

  it("does not submit when required enquiry fields are missing", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactPage />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Send your enquiry" }));

    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("submits a valid enquiry and confirms success", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactPage />);

    const user = await fillOutEnquiry();
    await user.click(screen.getByRole("button", { name: "Accept analytics" }));
    await user.click(screen.getByRole("button", { name: "Send your enquiry" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Your enquiry has been submitted");
    expect(window.dataLayer.map((entry) => Array.from(entry))).toContainEqual([
      "event",
      "generate_lead",
    ]);
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/contact.php",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Alex Smith",
          email: "alex@example.co.uk",
          service: "An application or AI pilot",
          message: "We need a customer portal.",
          website: "",
        }),
      }),
    );
    expect(screen.getByLabelText("Your name")).toHaveValue("");
  });

  it("shows the server error and preserves the enquiry for retry", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ ok: false, message: "Please try again later." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactPage />);

    const user = await fillOutEnquiry();
    await user.click(screen.getByRole("button", { name: "Send your enquiry" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Please try again later.");
    expect(screen.getByLabelText("Your name")).toHaveValue("Alex Smith");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
