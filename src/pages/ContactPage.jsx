import { trackEnquiry } from "../components/AnalyticsConsent.jsx";
import { useEffect, useRef, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { Icon, PageHero } from "../components/SiteComponents.jsx";
import { applicationPackages, fixedPriceWebsitePackages, websitePlans } from "../data/packages.jsx";
import { BUSINESS_PHONE, WHATSAPP_URL } from "../data/siteContent.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";

const displayPhone = BUSINESS_PHONE.replace(/^(\+44)(\d{4})(\d{6})$/, "$1 $2 $3");

const requiredFields = ["name", "email", "message"];
const requiredFieldMessages = {
  name: "Please enter your name.",
  email: "Please enter your email address.",
  message: "Please tell us a little about your project.",
};

const getFieldError = (field) => {
  if (!requiredFields.includes(field.name)) return "";
  if (!field.value.trim()) return requiredFieldMessages[field.name];
  if (field.name === "email" && field.validity.typeMismatch) {
    return "Enter a valid email address, such as you@company.co.uk.";
  }
  if (field.value.length > field.maxLength) return "Please shorten this field.";

  return "";
};

const getFormPayload = (form) =>
  Object.fromEntries(
    [...new FormData(form)].map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ]),
  );

const [intro, consultancy, websites, applications, other] = [
  "Free 30-minute intro call",
  "AI consultancy or Readiness Review",
  "A website",
  "An application or AI pilot",
  "Something else",
];
const serviceOptions = [intro, consultancy, websites, applications, other];

const enquiryServices = {
  intro: [intro],
  readiness: [consultancy, "AI Readiness Review"],
  consultancy: [consultancy, "Hourly developer help"],
  automation: [applications, "Workflow automation"],
  modernise: [applications, "Modernising an existing system"],
  ...Object.fromEntries(
    [...websitePlans, ...fixedPriceWebsitePackages].map(({ id, title }) => [id, [websites, title]]),
  ),
  ...Object.fromEntries(applicationPackages.map(({ id, title }) => [id, [applications, title]])),
};

const ContactPage = () => {
  const { path, hash, isPhone, navigationKey } = useRouter();
  const nameField = useRef(null);
  const enquiryDisclosure = useRef(null);
  const enquiryTarget = path.split("#")[0] === "/contact" ? (path.split("#")[1] ?? hash) : "";
  const selectedEnquiry = Object.hasOwn(enquiryServices, enquiryTarget)
    ? enquiryServices[enquiryTarget]
    : null;
  const [selectedService, selectedPackage] = selectedEnquiry || [other];
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const validateField = (field) =>
    setErrors((current) => ({ ...current, [field.name]: getFieldError(field) }));
  const handleFieldBlur = ({ target: field }) => {
    if (!requiredFields.includes(field.name)) return;

    setTouched((current) => ({ ...current, [field.name]: true }));
    validateField(field);
  };
  const handleFieldChange = ({ target: field }) => {
    if (touched[field.name]) validateField(field);
  };

  useEffect(() => {
    if (enquiryTarget !== "enquiry" && !selectedEnquiry) return;

    if (enquiryDisclosure.current) enquiryDisclosure.current.open = true;
    const frame = window.requestAnimationFrame(() => {
      const field = nameField.current;
      if (!field) return;

      field.scrollIntoView({ block: "center", behavior: "instant" });
      field.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [enquiryTarget, selectedEnquiry, isPhone, navigationKey]);

  const sendEnquiry = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (busy) return;
    const nextErrors = Object.fromEntries(
      requiredFields.map((name) => [name, getFieldError(form.elements.namedItem(name))]),
    );
    setErrors(nextErrors);
    setTouched(Object.fromEntries(requiredFields.map((name) => [name, true])));
    const firstInvalid = Object.keys(nextErrors).find((name) => nextErrors[name]);
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid).focus();
      return;
    }

    setBusy(true);
    setStatus(null);

    try {
      const payload = getFormPayload(form);
      if (selectedPackage && payload.service === selectedService) {
        payload.service = selectedPackage;
      }
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "We could not send your enquiry. Please try again.");
      }

      trackEnquiry();
      setStatus({
        ok: true,
        message:
          "Thank you. Your enquiry has been submitted. We will reply using the email address you provided.",
      });
      form.reset();
      setErrors({});
      setTouched({});
    } catch (error) {
      setStatus({
        ok: false,
        message:
          error instanceof SyntaxError || error instanceof TypeError
            ? "We could not send your enquiry. Please try again shortly."
            : error.message,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHero
        title="Request a free"
        accent="30-minute intro call"
        text="Ask about website design, hosting, AI consultancy or custom software. We aim to reply within one working day."
      />
      <section className="section client-contact">
        <div className="container contact-grid">
          <ResponsiveDetails className="enquiry card card-disclosure" ref={enquiryDisclosure}>
            <summary className="enquiry-header">
              <div>
                <h2>Contact ClaireTech.uk</h2>
                {selectedPackage && <p>Enquiring about {selectedPackage}</p>}
                <span className="form-required-note">
                  Name, email and project details are required.
                </span>
              </div>
              <span className="icon-box enquiry-header-icon">
                <Icon name="chat" />
              </span>
            </summary>
            <form
              onSubmit={sendEnquiry}
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
              noValidate
              aria-busy={busy}
            >
              <div className="enquiry-body">
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      ref={nameField}
                      className="form-control"
                      name="name"
                      aria-label="Your name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      autoComplete="name"
                      required
                      maxLength="100"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <span className="field-error" id="name-error">
                        {errors.name}
                      </span>
                    )}
                  </label>
                  <label>
                    Email address
                    <input
                      className="form-control"
                      name="email"
                      aria-label="Email address"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      type="email"
                      autoComplete="email"
                      required
                      maxLength="200"
                      placeholder="you@yourbusiness.co.uk"
                    />
                    {errors.email && (
                      <span className="field-error" id="email-error">
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>
                <label>
                  We’re interested in
                  <select
                    key={selectedService}
                    className="form-select"
                    name="service"
                    defaultValue={selectedService}
                  >
                    {serviceOptions.map((service) => (
                      <option key={service}>{service}</option>
                    ))}
                  </select>
                </label>
                <label>
                  About your project
                  <textarea
                    className="form-control"
                    name="message"
                    aria-label="About your project"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    required
                    maxLength="5000"
                    rows="6"
                    placeholder="What would you like to improve or build?"
                  />
                  {errors.message && (
                    <span className="field-error" id="message-error">
                      {errors.message}
                    </span>
                  )}
                </label>
                <label className="honeypot" aria-hidden="true">
                  Website
                  <input name="website" tabIndex="-1" autoComplete="off" />
                </label>
              </div>
              <div className="enquiry-footer">
                <p className="small enquiry-privacy">
                  We use your details to respond about your project.{" "}
                  <AppLink to="/privacy">Enquiry privacy</AppLink>.
                </p>
                <button className="btn site-button button" disabled={busy} type="submit">
                  {busy ? "Sending your enquiry…" : "Send your enquiry"}
                  <Icon name="send" />
                </button>
                {status && (
                  <div
                    className={`alert mb-0 ${status.ok ? "alert-success" : "alert-danger"}`}
                    role={status.ok ? "status" : "alert"}
                  >
                    {status.message}
                  </div>
                )}
              </div>
            </form>
          </ResponsiveDetails>
          <div className="contact-information">
            <div className="contact-methods">
              <a
                className="contact-method card"
                href="mailto:info@clairetech.uk"
                aria-label="Email info@clairetech.uk"
              >
                <span className="contact-method-header">
                  <span className="icon-box">
                    <Icon name="mail" />
                  </span>
                  <small>Email</small>
                </span>
                <span className="contact-method-footer">
                  <strong>info@clairetech.uk</strong>
                </span>
              </a>
              <a
                className="contact-method card"
                href={`tel:${BUSINESS_PHONE}`}
                aria-label={`Call us ${displayPhone}`}
              >
                <span className="contact-method-header">
                  <span className="icon-box">
                    <Icon name="phone" />
                  </span>
                  <small>Call us</small>
                </span>
                <span className="contact-method-footer">
                  <strong>{displayPhone}</strong>
                </span>
              </a>
              <details className="whatsapp-chat">
                <summary className="site-button">
                  <Icon name="whatsapp" />
                  Chat on WhatsApp
                </summary>
                <div className="whatsapp-chat-body">
                  <p className="whatsapp-chat-greeting">
                    <strong>ClaireTech</strong>
                    Hi! How can we help with your project?
                  </p>
                  <form
                    className="whatsapp-chat-compose"
                    aria-label="WhatsApp chat"
                    action={WHATSAPP_URL}
                    method="get"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <textarea
                      className="form-control"
                      aria-label="WhatsApp message"
                      name="text"
                      placeholder="Write your message…"
                      rows="5"
                      required
                    />
                    <button
                      className="btn site-button button"
                      type="submit"
                      aria-label="Continue in WhatsApp"
                    >
                      <Icon name="send" />
                    </button>
                  </form>
                </div>
              </details>
            </div>
            <ResponsiveDetails className="next-steps card card-disclosure">
              <summary className="next-steps-heading">
                <h2>
                  <span className="icon-box">
                    <Icon name="help" />
                  </span>
                  What happens next?
                </h2>
              </summary>
              <ol className="list-group list-group-numbered list-group-flush">
                <li className="list-group-item">We review your enquiry.</li>
                <li className="list-group-item">We discuss what you need and the options.</li>
                <li className="list-group-item">You receive a written scope and quote.</li>
              </ol>
            </ResponsiveDetails>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
