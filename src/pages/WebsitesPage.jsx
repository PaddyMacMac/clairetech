import { ConsultancyStrip, PackageGrid, PriceNote } from "../components/PageSections.jsx";
import { PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { fixedPriceWebsitePackages, websitePlans } from "../data/packages.jsx";
import { HOURLY_RATE_LABEL } from "../data/siteContent.jsx";

const WebsitesPage = () => (
  <>
    <PageHero
      tagline="Managed plans and fixed-price builds."
      title="Websites that work."
      accent="Built around your needs."
      text="Choose a managed monthly plan with hosting, email and support, or a fixed-price static or WordPress website."
    />
    <section className="section packages website-packages" id="plans">
      <div className="container">
        <SectionTitle
          label="MANAGED MONTHLY PLANS"
          title="Pick the plan that fits."
          text="Every monthly plan includes hosting, SSL, backups and support."
        />
        <PackageGrid items={websitePlans} />
      </div>
    </section>
    <section className="section packages website-packages" id="fixed-price">
      <div className="container">
        <SectionTitle
          label="FIXED-PRICE PACKAGES"
          title="Choose your website package."
          text="Choose a five-page static site or an editable WordPress site, with hosting options to suit you."
        />
        <PackageGrid items={fixedPriceWebsitePackages} />
        <PriceNote />
        <ConsultancyStrip
          title="Build your own AI-driven website, with us beside you."
          text={`Book one or more hours for help planning, building or launching your site. ${HOURLY_RATE_LABEL}, no contract.`}
        />
      </div>
    </section>
  </>
);

export default WebsitesPage;
