import { Packages, ServiceDetails } from "../components/PageSections.jsx";
import { CTA, PageHero } from "../components/SiteComponents.jsx";

const ServicesPage = () => (
  <>
    <PageHero
      label="CONSULT. BUILD. CONNECT. MAINTAIN."
      title={
        <>
          Clear services.
          <br />
          <em>Useful results.</em>
        </>
      }
      text="Websites, software, databases and hosting, with AI consultancy and automation where they add value. Compare the first-year website packages below, or ask for a written quote for custom work."
    />
    <ServiceDetails />
    <Packages />
    <CTA />
  </>
);

export default ServicesPage;
