export const requiredFields = ["name", "email", "message"] as const;
type Field = (typeof requiredFields)[number];
type Enquiry = Readonly<Record<Field | "service" | "website", string>>;
const requiredFieldMessages: Record<Field, string> = {
  name: "Please enter your name.",
  email: "Please enter your email address.",
  message: "Please tell us a little about your project.",
};

export function isRequiredField(
  target: unknown,
): target is (HTMLInputElement | HTMLTextAreaElement) & { name: Field } {
  return (
    (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) &&
    Object.hasOwn(requiredFieldMessages, target.name)
  );
}

export function getFieldError(field: unknown) {
  if (!field || !isRequiredField(field)) return "Please check the form fields.";
  if (!field.value.trim()) return requiredFieldMessages[field.name];
  if (field.name === "email" && field.validity.typeMismatch)
    return "Enter a valid email address, such as you@company.co.uk.";
  return field.maxLength >= 0 && field.value.length > field.maxLength
    ? "Please shorten this field."
    : "";
}

export function buildEnquiry(
  form: HTMLFormElement,
  selectedService: string,
  selectedPackage?: string,
): Enquiry {
  const fields = new FormData(form);
  function read(key: keyof Enquiry) {
    const value = fields.get(key);
    return typeof value === "string" ? value.trim() : "";
  }
  const service = read("service");
  return {
    name: read("name"),
    email: read("email"),
    service: selectedPackage && service === selectedService ? selectedPackage : service,
    message: read("message"),
    website: read("website"),
  };
}

export const deliveryError = "We could not send your enquiry. Please try again shortly.";
export class EnquiryError extends Error {}
export async function submitEnquiry(payload: Enquiry, signal: AbortSignal) {
  const response = await fetch("/api/contact.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("ok" in data) || typeof data.ok !== "boolean")
    throw new Error(deliveryError);
  if (!response.ok || !data.ok) {
    const message =
      "message" in data && typeof data.message === "string" ? data.message.trim() : "";
    throw new EnquiryError(message || deliveryError);
  }
}
