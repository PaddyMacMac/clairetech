import { PageBanner } from "../components/SharedComponents.jsx";
import { ContactSection } from "../components/ContactSection.jsx";
import { pageIcons } from "../data/siteContent.jsx";

const ContactPage = () => (
  <>
    <PageBanner
      icon={pageIcons["/contact"]}
      title="Contact"
      lead="Tell us about your business and what you have in mind: a first website, a fresh start or an app to make life easier."
    />
    <section className="wrap split sec-s">
      <ContactSection />
    </section>
  </>
);

export { ContactPage };
