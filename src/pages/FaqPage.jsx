import {
  ContactCallToAction,
  FaqList,
  PageBanner,
} from "../components/SharedComponents.jsx";
import { CircleHelpIcon } from "../components/Icons.jsx";

const FaqPage = () => (
  <>
    <PageBanner
      icon={CircleHelpIcon}
      title="Frequently asked questions"
      lead="Practical answers about your website, company email, bespoke software and working with ClaireTech."
    />
    <section className="wrap sec-s faq-section">
      <FaqList />
      <p className="small">
        Your written quote confirms the scope, price, renewals and support
        arrangements for your project.
      </p>
    </section>
    <ContactCallToAction text="Still have a question? Tell us what you need and we will help you work through the options." />
  </>
);

export { FaqPage };
