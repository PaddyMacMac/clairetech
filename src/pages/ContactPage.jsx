import { useState } from "react";
import { AppLink } from "../routing/Router.jsx";
import { Button, Eyebrow, Icon, PageHero } from "../components/SiteComponents.jsx";

const packageServices = {
  essentials: "Website Essentials (£29/month)",
  business: "Website Business (£59/month)",
  pilot: "AI Pilot (£750)",
  custom: "Custom build",
  "java-web": "Bespoke Java web application",
  "java-desktop": "Bespoke Java desktop application",
  wordpress: "WordPress website (£249 first year)",
  static: "Static website (£199 first year)",
};

const ContactPage = () => {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const fieldError = (field) => {
    if (!["name", "email", "message"].includes(field.name)) return "";
    if (!field.value.trim()) return {name:"Please enter your name.",email:"Please enter your email address.",message:"Please tell us a little about your project."}[field.name];
    if (field.name === "email" && field.validity.typeMismatch) return "Enter a valid email address, such as you@company.co.uk.";
    if (field.value.length > field.maxLength) return "Please shorten this field.";
    return "";
  };
  const validateField = (field) => setErrors(current => ({...current, [field.name]: fieldError(field)}));
  const selectedService =
    packageServices[window.location.hash.slice(1)] || "Something else";

  const sendEnquiry = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (busy) return;
    const nextErrors = Object.fromEntries(["name", "email", "message"].map(name => [name, fieldError(form.elements.namedItem(name))]));
    setErrors(nextErrors);
    setTouched({name:true,email:true,message:true});
    const firstInvalid = Object.keys(nextErrors).find(name => nextErrors[name]);
    if (firstInvalid) { form.elements.namedItem(firstInvalid).focus(); return; }

    setBusy(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries([...new FormData(form)].map(([key,value]) => [key, typeof value === "string" ? value.trim() : value]))),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data.message || "We could not send your enquiry. Please try again.",
        );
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
        label="LET’S MAKE SOMETHING USEFUL"
        title={
          <>
            Your next step
            <br />
            starts <em>here.</em>
          </>
        }
        text="Tell ClaireTech what takes up your time. A short description is enough to start a practical conversation."
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-information">
            <Eyebrow>START A PROJECT</Eyebrow>
            <h2>
              Bring the challenge.
              <br />
              Explore the options.
            </h2>
            <p>
              Tell us which service interests you, and share a budget or
              timescale if you have one.
            </p>
            <div className="contact-methods">
              <a
                className="contact-method card"
                href="mailto:info@clairetech.uk"
                aria-label="Email info@clairetech.uk"
              >
                <span className="contact-method-icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>Email</small>
                  <strong>info@clairetech.uk</strong>
                </span>
                <Icon className="contact-method-arrow" name="forward" />
              </a>
              <a
                className="contact-method card"
                href="tel:+447514227397"
                aria-label="Call 07514 227397"
              >
                <span className="contact-method-icon">
                  <Icon name="phone" />
                </span>
                <span>
                  <small>Call</small>
                  <strong>07514 227397</strong>
                </span>
                <Icon className="contact-method-arrow" name="arrow" />
              </a>
            </div>
            <div className="contact-location">
              <Icon name="pin" />
              <span>
                <strong>Manchester, UK</strong>
                <small>Working with businesses across the UK</small>
              </span>
            </div>
            <div className="next-steps card">
              <div className="next-steps-heading">
                <span className="contact-method-icon">
                  <Icon name="check" />
                </span>
                <h3>What happens next?</h3>
              </div>
              <ol className="list-group list-group-numbered list-group-flush">
                <li className="list-group-item">We review your enquiry.</li>
                <li className="list-group-item">
                  We discuss what you need and the options.
                </li>
                <li className="list-group-item">
                  You receive a written scope and quote.
                </li>
              </ol>
            </div>
          </div>
          <form
            className="enquiry card"
            onSubmit={sendEnquiry}
            onBlur={(event) => { const field = event.target; if (["name","email","message"].includes(field.name)) { setTouched(current => ({...current,[field.name]:true})); validateField(field); } }}
            onChange={(event) => { if (touched[event.target.name]) validateField(event.target); }}
            noValidate
            aria-busy={busy}
          >
            <div className="enquiry-header">
              <div>
                <span className="enquiry-kicker">PROJECT ENQUIRY</span>
                <h2>Tell us what you have in mind.</h2>
                <p>Tell us what you need. We’ll help define the next step.</p><span className="form-required-note">Name, email and project details are required.</span>
              </div>
              <span className="enquiry-header-icon">
                <Icon name="chat" />
              </span>
            </div>
            <div className="enquiry-body">
              <div className="form-row">
                <label>
                  Your name
                  <input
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
                  {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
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
                  {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
                </label>
              </div>
              <label>
                We’re interested in
                <select
                  className="form-select"
                  name="service"
                  defaultValue={selectedService}
                >
                  {[
                    "AI Pilot (£750)",
                    "AI assistant or document search",
                    "Automation or reporting",
                    "Custom web app or portal",
                    "Bespoke Java web application",
                    "Bespoke Java desktop application",
                    "Website Essentials (£29/month)",
                    "Website Business (£59/month)",
                    "WordPress website (£249 first year)",
                    "Static website (£199 first year)",
                    "Modernise or support an old system",
                    "Something else",
                  ].map((service) => (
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
                  {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
              </label>
              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex="-1" autoComplete="off" />
              </label>
              <p className="small enquiry-privacy">
                We use your details to respond about your project.{" "}
                <AppLink to="/privacy">Enquiry privacy</AppLink>.
              </p>
              <button
                className="btn btn-primary button"
                disabled={busy}
                type="submit"
              >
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
