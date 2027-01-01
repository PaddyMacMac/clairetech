import { PageHero } from "../../shared/SiteComponents.tsx";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  DISPLAY_PHONE,
  PRIVACY_UPDATED,
} from "../../shared/siteContent.ts";
import { AppLink } from "../../routing/Router.tsx";
import { Icon } from "../../shared/Icon.tsx";

// What the website and our contact routes actually collect. Keep this in step
// with the enquiry form (public/api), the chat assistant and the contact links.
const uses = [
  [
    "send",
    "blue",
    "Enquiry form",
    "Your name, email address, the service you are interested in and your message.",
    "To reply to you and discuss the work you asked about. Our lawful basis is taking steps at your request before a contract, or our legitimate interest in answering enquiries.",
  ],
  [
    "mail",
    "violet",
    "Email, phone and WhatsApp",
    "Whatever you choose to send us, with your email address or phone number.",
    "To reply and discuss your project, on the same lawful basis as the enquiry form.",
  ],
  [
    "ai",
    "amber",
    "Website chat assistant",
    "The questions you type into the chat and the assistant’s answers.",
    "To answer questions about our services. Please do not share sensitive or personal details in the chat. Our lawful basis is our legitimate interest in helping visitors.",
  ],
  [
    "web",
    "green",
    "Running the website",
    "Standard server records such as your IP address, browser and the pages requested.",
    "To deliver the website, keep it secure and stop misuse of the enquiry form. Our lawful basis is our legitimate interest in a working, secure website.",
  ],
];

const PrivacyPage = () => (
  <>
    <PageHero
      className="privacy-hero"
      title="Privacy"
      accent="notice"
      text="What we collect when you contact us or use this website, why we use it, who helps us process it, and the choices and rights you have."
    />
    <section className="section">
      <div className="container">
        <div className="prose privacy">
          <p className="privacy-summary">
            <strong>At a glance:</strong> we use details you send by form, email, phone, WhatsApp or
            website chat to respond and run the site. The site also creates basic server records;
            the form uses a necessary session cookie and chat may store a continuity identifier. We
            do not sell your information or use advertising or analytics cookies.
          </p>

          <h2>Who we are</h2>
          <p>
            ClaireTech.uk is a software studio in Manchester, UK, and is responsible for the
            information described here. For anything about your information, email{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> or call{" "}
            <a href={`tel:${BUSINESS_PHONE}`}>{DISPLAY_PHONE}</a>.
          </p>

          <h2>What we collect and why</h2>
          <dl className="privacy-uses">
            {uses.map(([icon, tone, source, collected, purpose]) => (
              <div className="tone" data-tone={tone} key={source}>
                <dt>
                  <span className="icon-box">
                    <Icon name={icon} />
                  </span>
                  {source}
                </dt>
                <dd>
                  <p>{collected}</p>
                  <p>{purpose}</p>
                </dd>
              </div>
            ))}
          </dl>

          <h2>Cookies and storage</h2>
          <p>
            We do not use analytics or advertising cookies. When you send an enquiry, the form sets
            one strictly necessary session cookie, used only to limit repeated submissions. The chat
            assistant may store an identifier in your browser so a conversation can continue from
            page to page. The website’s fonts are served from our own site, so showing the text
            sends nothing to Google or other font services.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We share information only with the providers that help us run this website and reply to
            you: our website and email hosting provider, Botpress (the chat assistant) and, if you
            choose to contact us that way, WhatsApp. They may only use it to provide their service.
            Where a provider handles information outside the UK, it must be protected by the
            safeguards UK data protection law requires. If you become a client, we agree in writing
            how any project data will be handled before we access it.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries and our replies while we deal with them and any follow-up, and for no
            more than 24 months after our last contact unless you become a client. Client records
            are kept for as long as the work and our accounting and legal obligations require.
            Server records are kept by our hosting provider for a short period.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask for a copy of your information, and ask us to correct it, delete it, limit
            how we use it or stop using it. Email{" "}
            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a> and we will reply within one
            month. If you are unhappy with how we have handled your information, please tell us
            first; you can also complain to the{" "}
            <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer">
              Information Commissioner’s Office (ICO)
            </a>
            .
          </p>

          <h2>Changes to this notice</h2>
          <p>
            We update this notice when the way we handle information changes. It was last updated on{" "}
            {PRIVACY_UPDATED}. Questions? <AppLink to="/contact">Contact us</AppLink>.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default PrivacyPage;
