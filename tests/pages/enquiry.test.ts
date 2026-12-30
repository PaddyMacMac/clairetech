import { it, expect, vi } from "vitest";
import { buildEnquiry, deliveryError, submitEnquiry } from "../../src/features/contact/enquiry.ts";
const enquiry = {
  name: "Alex",
  email: "alex@example.org",
  service: "A website",
  message: "A new website",
  website: "",
};
it.each([null, {}, { ok: "true" }, { ok: false, message: 42 }])(
  "rejects a malformed enquiry response %j",
  async (body) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => body }));
    await expect(submitEnquiry(enquiry, new AbortController().signal)).rejects.toThrow(
      deliveryError,
    );
  },
);
it("uses a package only when the visitor retains the selected service", () => {
  const form = document.createElement("form");
  form.innerHTML = '<input name="name" value=" Alex "><input name="service" value="A website">';
  expect(buildEnquiry(form, "A website", "Essentials")).toMatchObject({
    name: "Alex",
    service: "Essentials",
  });
  expect(buildEnquiry(form, "AI consultancy", "Review").service).toBe("A website");
});
