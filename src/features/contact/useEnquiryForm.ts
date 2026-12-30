import { useEffect, useRef, useState } from "react";
import { useRouter } from "../../routing/Router.tsx";
import {
  getFieldError,
  isRequiredField,
  requiredFields,
  buildEnquiry,
  submitEnquiry,
  EnquiryError,
  deliveryError,
} from "./enquiry.ts";
import { defaultService, enquiryServices } from "./services.ts";
export const useEnquiryForm = () => {
  const { path, hash, isPhone, navigationKey } = useRouter();
  const nameField = useRef<HTMLInputElement>(null);
  const [pagePath, pathHash] = path.split("#");
  const enquiryTarget = pagePath === "/contact" ? (pathHash ?? hash) : "";
  const selectedEnquiry = Object.hasOwn(enquiryServices, enquiryTarget)
    ? enquiryServices[enquiryTarget]
    : null;
  const [selectedService, selectedPackage] = selectedEnquiry ?? [defaultService];
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Readonly<{ ok: boolean; message: string }> | null>(null);
  const pending = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      pending.current?.abort();
    },
    [],
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const validateField = (field: HTMLInputElement | HTMLTextAreaElement) =>
    setErrors((current) => ({ ...current, [field.name]: getFieldError(field) }));
  const handleFieldBlur = ({ target: field }: React.SyntheticEvent<HTMLFormElement>) => {
    if (!isRequiredField(field)) return;

    setTouched((current) => ({ ...current, [field.name]: true }));
    validateField(field);
  };
  const handleFieldChange = ({ target: field }: React.SyntheticEvent<HTMLFormElement>) => {
    if (isRequiredField(field) && touched[field.name]) validateField(field);
  };

  useEffect(() => {
    if (enquiryTarget !== "enquiry" && !selectedEnquiry) return;

    const frame = window.requestAnimationFrame(() => {
      const field = nameField.current;
      if (!field) return;

      field.scrollIntoView({ block: "center", behavior: "instant" });
      field.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [enquiryTarget, selectedEnquiry, isPhone, navigationKey]);

  const sendEnquiry = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (pending.current) return;
    const nextErrors = Object.fromEntries(
      requiredFields.map((name) => [name, getFieldError(form.elements.namedItem(name))]),
    );
    setErrors(nextErrors);
    setTouched(Object.fromEntries(requiredFields.map((name) => [name, true])));
    const firstInvalid = Object.keys(nextErrors).find((name) => nextErrors[name]);
    if (firstInvalid) {
      const first = form.elements.namedItem(firstInvalid);
      if (first instanceof HTMLElement) first.focus();
      return;
    }

    const request = new AbortController();
    pending.current = request;
    setBusy(true);
    setStatus(null);
    try {
      await submitEnquiry(buildEnquiry(form, selectedService, selectedPackage), request.signal);
      if (request.signal.aborted) return;
      setStatus({
        ok: true,
        message:
          "Thank you. Your enquiry has been submitted. We will reply using the email address you provided.",
      });
      form.reset();
      setErrors({});
      setTouched({});
    } catch (error) {
      if (!request.signal.aborted)
        setStatus({
          ok: false,
          message: error instanceof EnquiryError ? error.message : deliveryError,
        });
    } finally {
      pending.current = null;
      if (!request.signal.aborted) setBusy(false);
    }
  };
  return {
    busy,
    status,
    errors,
    nameField,
    selectedPackage,
    selectedService,
    handleFieldBlur,
    handleFieldChange,
    sendEnquiry,
  };
};
