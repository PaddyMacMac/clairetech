import { useEffect, useRef, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { Eyebrow, Icon, PageHero } from "../components/SiteComponents.jsx";
import { applicationPackages, fixedPriceWebsitePackages, websitePlans } from "../data/packages.jsx";
import {
  BUSINESS_PHONE,
  HOURLY_RATE_LABEL,
  READINESS_REVIEW_PRICE,
  WHATSAPP_URL,
} from "../data/siteContent.jsx";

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

const packageServices = {
  readiness: `AI Readiness Review (${READINESS_REVIEW_PRICE}, fixed)`,
  consultancy: `AI consultancy (${HOURLY_RATE_LABEL})`,
  ...Object.fromEntries([
    ...websitePlans.map(({ id, title, price }) => [id, `${title} (${price}/month)`]),
    ...fixedPriceWebsitePackages.map(({ id, title, price }) => [id, `${title} (${price})`]),
    ...applicationPackages.map(({ id, title, price }) => [id, `${title} (${price.toLowerCase()})`]),
  ]),
  automation: "AI agents and workflow automation",
  modernise: "Modernise or support an old system",
};

const serviceOptions = [...Object.values(packageServices), "Something else"];

const ContactPage = () => {
  const { path, hash } = useRouter();
  const nameField = useRef(null);
  const enquiryTarget = path.split("#")[1] ?? hash;
  const hasSelectedService = Object.hasOwn(packageServices, enquiryTarget);
  const selectedService = hasSelectedService ? packageServices[enquiryTarget] : "Something else";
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
    if (enquiryTarget !== "enquiry" && !hasSelectedService) return;

    const frame = window.requestAnimationFrame(() => {
      const field = nameField.current;
      if (!field) return;

      field.scrollIntoView({ block: "center", behavior: "instant" });
      field.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [enquiryTarget, hasSelectedService]);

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
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(getFormPayload(form)),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.message || "We could not send your enquiry. Please try again.");
      }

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
        tagline="Bring an idea, a question or a challenge."
        title="Your next step"
        accent="starts here."
        text="Tell ClaireTech what takes up your time. A short description is enough to start a practical conversation."
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-information">
            <Eyebrow>START A PROJECT</Eyebrow>
            <h2 className="section-title">Explore the options.</h2>
            <div className="contact-location">
              <Icon name="pin" />
              <span>
                <strong>Manchester, UK</strong>
                <small>Working with businesses across the UK</small>
              </span>
            </div>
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
              <details className="whatsapp-chat" open>
                <summary>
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
                      className="btn btn-primary button"
                      type="submit"
                      aria-label="Continue in WhatsApp"
                    >
                      <Icon name="send" />
                    </button>
                  </form>
                </div>
              </details>
            </div>
            <div className="next-steps card">
              <div className="next-steps-heading">
                <span className="icon-box">
                  <Icon name="help" />
                </span>
                <h3>What happens next?</h3>
              </div>
              <ol className="list-group list-group-numbered list-group-flush">
                <li className="list-group-item">We review your enquiry.</li>
                <li className="list-group-item">We discuss what you need and the options.</li>
                <li className="list-group-item">You receive a written scope and quote.</li>
              </ol>
            </div>
          </div>
          <form
            className="enquiry card"
            onSubmit={sendEnquiry}
            onBlur={handleFieldBlur}
            onChange={handleFieldChange}
            noValidate
            aria-busy={busy}
          >
            <div className="enquiry-header">
              <div>
                <span className="enquiry-kicker">PROJECT ENQUIRY</span>
                <h2>Tell us what you have in mind.</h2>
                <p>Tell us what you need. We’ll help define the next step.</p>
                <span className="form-required-note">
                  Name, email and project details are required.
                </span>
              </div>
              <span className="icon-box enquiry-header-icon">
                <Icon name="chat" />
              </span>
            </div>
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
              <button className="btn btn-primary button" disabled={busy} type="submit">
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
        </div>
      </section>
    </>
  );
};

export default ContactPage;
