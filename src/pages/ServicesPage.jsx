import { ServiceDetails } from "../components/PageSections.jsx";
import { CTA, PageHero } from "../components/SiteComponents.jsx";

const ServicesPage = () => (
  <>
    <PageHero
      label="WEBSITE DESIGN · JAVA APPLICATIONS · AI"
      title={
        <>
          Clear services.
          <br />
          <em>Useful results.</em>
        </>
      }
      text="Website design, bespoke Java web and desktop applications, AI development and AI consultancy. Explore our capabilities, then compare prices on the Packages page or discuss a specification for a custom project."
    />
    <ServiceDetails />
    <CTA />
  </>
);

export default ServicesPage;
