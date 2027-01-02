import { useEnquiryForm } from "./useEnquiryForm.ts";
import { AppLink } from "../../routing/Router.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { PageHero } from "../../shared/SiteComponents.tsx";
import { serviceOptions } from "./services.ts";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  DISPLAY_PHONE,
  WHATSAPP_URL,
} from "../../shared/siteContent.ts";

const ContactPage = () => {
  const {
    busy,
    status,
    errors,
    nameField,
    selectedPackage,
    selectedService,
    handleFieldBlur,
    handleFieldChange,
    sendEnquiry,
  } = useEnquiryForm();
  return (
    <>
      <PageHero
        title="Request a free"
        accent="30-minute intro call"
        text="Ask about AI and automation, custom software, website design or hosting. We aim to reply within one working day."
      />
      <section className="section">
        <div className="container contact-grid">
          <form
            className="enquiry card"
            onSubmit={sendEnquiry}
            onBlur={handleFieldBlur}
            onChange={handleFieldChange}
            noValidate
            aria-busy={busy}
          >
            <div className="enquiry-header">
              <span className="icon-box">
                <Icon name="chat" />
              </span>
              <div>
                <h2>Contact ClaireTech.uk</h2>
                {selectedPackage && <p>Enquiring about {selectedPackage}</p>}
                <span className="form-required-note">
                  Name, email and project details are required.
                </span>
              </div>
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
                    maxLength={100}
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
                    maxLength={200}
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
                  maxLength={5000}
                  rows={6}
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
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="enquiry-footer">
              <p className="small">
                We use your details only to reply about your project. See our{" "}
                <AppLink to="/privacy">privacy notice</AppLink>.
              </p>
              <button className="button button-primary" disabled={busy} type="submit">
                {busy ? "Sending your enquiry…" : "Send your enquiry"}
                <Icon name="send" />
              </button>
              {status && (
                <div
                  className={status.ok ? "alert alert-success" : "alert alert-danger"}
                  role={status.ok ? "status" : "alert"}
                >
                  {status.message}
                </div>
              )}
            </div>
          </form>
          <div className="contact-information">
            <div className="contact-methods">
              <a
                className="contact-method card"
                href={`mailto:${BUSINESS_EMAIL}`}
                aria-label={`Email ${BUSINESS_EMAIL}`}
              >
                <span className="contact-method-header">
                  <span className="icon-box">
                    <Icon name="mail" />
                  </span>
                  <span>Email</span>
                </span>
                <strong>{BUSINESS_EMAIL}</strong>
              </a>
              <a
                className="contact-method card"
                href={`tel:${BUSINESS_PHONE}`}
                aria-label={`Call us ${DISPLAY_PHONE}`}
              >
                <span className="contact-method-header">
                  <span className="icon-box">
                    <Icon name="phone" />
                  </span>
                  <span>Call us</span>
                </span>
                <strong>{DISPLAY_PHONE}</strong>
              </a>
              <details className="whatsapp-chat card">
                <summary className="whatsapp-chat-head">
                  <span className="icon-box">
                    <Icon name="whatsapp" />
                  </span>
                  <span>Chat on WhatsApp</span>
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
                    <label className="whatsapp-chat-label" htmlFor="whatsapp-message">
                      Your message
                    </label>
                    <textarea
                      className="form-control"
                      id="whatsapp-message"
                      aria-label="WhatsApp message"
                      name="text"
                      placeholder="Write your message…"
                      rows={4}
                      required
                    />
                    <button className="button" type="submit">
                      Continue in WhatsApp
                      <Icon name="send" />
                    </button>
                  </form>
                </div>
              </details>
            </div>
            <details className="card next-steps">
              <summary className="next-steps-head">
                <span className="icon-box">
                  <Icon name="help" />
                </span>
                <h2>What happens after I enquire?</h2>
              </summary>
              <ol className="next-steps-list">
                <li>We review your enquiry within one working day.</li>
                <li>
                  We discuss your needs and agree a written scope and price, with no obligation.
                </li>
              </ol>
            </details>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
