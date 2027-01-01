import { Band, InfoGrid } from "../../shared/CardGroups.tsx";
import { PlanGrid } from "../../shared/Cards.tsx";
import { CTA, PageHero, SectionTitle } from "../../shared/SiteComponents.tsx";
import { fixedPriceWebsitePackages, websitePlans } from "./packages.ts";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
} from "../../shared/siteContent.ts";

const websiteStandards = [
  [
    "compass",
    "Clear structure for search",
    "Fast, accessible pages with clear content and the metadata search engines use.",
  ],
  [
    "shield",
    "Accessible & secure",
    "Designed for everyone to use, with SSL, backups and security updates handled for you.",
  ],
  [
    "launch",
    "Fast on every device",
    "Lightweight pages that load quickly on phones, tablets and desktops.",
  ],
  ["key", "Yours to keep", "Your domain, content and code remain yours. There is no lock-in."],
];

const WebsitesPage = () => (
  <>
    <PageHero
      className="price-accent"
      title="Business websites"
      accent="built around you"
      text={`Accessible websites that make it easy for customers to understand your services and get in touch. Managed plans start at ${WEBSITE_PLAN_STARTING_PRICE} a month; one-off five-page builds start at ${FIXED_PRICE_WEBSITE_STARTING_PRICE}.`}
    />

    <section className="section price-accent" id="plans">
      <div className="container">
        <div id="monthly-plans">
          <div className="managed-plan-heading">
            <SectionTitle
              title="Managed"
              accent="website plans"
              text="Hosting, SSL, backups, a contact form and essential SEO are included. Choose the page count, email and support you need."
            />
          </div>
          <PlanGrid items={websitePlans} />
        </div>
      </div>
    </section>

    <section className="section band-alt price-accent" id="fixed-price">
      <div className="container">
        <SectionTitle
          title="One-off"
          accent="website builds"
          text="Prefer a one-off build? Choose self-hosted files, a hosted site or editable WordPress."
        />
        <PlanGrid items={fixedPriceWebsitePackages} />
      </div>
    </section>

    <Band
      id="website-standards"
      title="Built for people,"
      accent="clear for search"
      text="Every site is designed to be easy to use, quick to load and clearly structured for search engines. No one can promise rankings."
    >
      <InfoGrid items={websiteStandards} label="Standards for every website" />
    </Band>

    <CTA
      title="Not sure which plan fits?"
      text="Tell us about your organisation. We’ll recommend the right option and confirm the price in writing."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default WebsitesPage;
