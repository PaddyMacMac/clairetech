import { useState } from "react";
import { IconTile, PageBanner } from "../components/SharedComponents.jsx";
import {
  InfoIcon,
  MapPinIcon,
  MessageIcon,
  SendIcon,
} from "../components/Icons.jsx";
import { pageIcons } from "../data/siteContent.jsx";

const serviceOptions = [
  "WordPress £249 package",
  "Java web application",
  "Email & hosting",
  "Something else",
];

const contactDetails = [
  {
    label: "Based in",
    value: "Manchester, UK",
    icon: MapPinIcon,
  },
  {
    label: "Works with",
    value: "Businesses across the UK, remotely or in person",
    icon: InfoIcon,
  },
  {
    label: "What happens next",
    value: "You get a reply with next steps and a no-obligation quote",
    icon: MessageIcon,
  },
];

const getSubmissionErrorMessage = (error) => {
  if (error instanceof SyntaxError || error instanceof TypeError) {
    return "We could not send your enquiry. Please try again shortly.";
  }

  return error.message || "We could not send your enquiry. Please try again.";
};

const submitEnquiry = async (formData) => {
  const response = await fetch("/api/contact.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(
      result.message || "We could not send your enquiry. Please try again.",
    );
  }
};

const ContactDetails = () => (
  <ul className="facts">
    {contactDetails.map(({ label, value, icon: Icon }) => (
      <li key={label}>
        <IconTile icon={Icon} />
        <div>
          <b>{label}</b>
          {value}
        </div>
      </li>
    ))}
  </ul>
);

const EnquiryForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (isSubmitting || !form.reportValidity()) {
      return;
    }

    const formData = Object.fromEntries(new FormData(form));
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      await submitEnquiry(formData);
      setSubmissionStatus({
        isSuccess: true,
        message:
          "Thank you. Your enquiry has been submitted. We will reply using the email address you provided.",
      });
      form.reset();
    } catch (error) {
      setSubmissionStatus({
        isSuccess: false,
        message: getSubmissionErrorMessage(error),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="card form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="grid2">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength="100"
            placeholder="Alex Smith"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength="200"
            placeholder="alex@yourbusiness.co.uk"
          />
        </label>
      </div>
      <label>
        We’re interested in
        <select name="service" defaultValue={serviceOptions[0]}>
          {serviceOptions.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label>
        About your project
        <textarea
          name="message"
          required
          rows="5"
          maxLength="5000"
          placeholder="What does your business do, and what would you like to build?"
        />
      </label>
      <label className="form-honeypot" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" className="btn btn-green" disabled={isSubmitting}>
        <span>
          {isSubmitting ? "Sending your enquiry…" : "Send your enquiry"}
        </span>
        <SendIcon className="ic" aria-hidden="true" />
      </button>
      <p className="small">
        We use your details to respond about your project. Prefer email?{" "}
        <a href="mailto:info@clairetech.uk">info@clairetech.uk</a>
      </p>
      {submissionStatus && (
        <div
          className={`result${submissionStatus.isSuccess ? "" : " result-error"}`}
          role={submissionStatus.isSuccess ? "status" : "alert"}
        >
          {submissionStatus.message}
        </div>
      )}
    </form>
  );
};

const ContactPage = () => (
  <>
    <PageBanner
      icon={pageIcons["/contact"]}
      title="Contact"
      lead="Tell us about your business and what you have in mind: a first website, a fresh start or an app to make life easier."
    />
    <section className="wrap split sec-s">
      <ContactDetails />
      <EnquiryForm />
    </section>
  </>
);

export { ContactPage };
