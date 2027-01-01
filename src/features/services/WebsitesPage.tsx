import { Band, InfoGrid } from "../../shared/CardGroups.tsx";
import { PlanGrid } from "../../shared/Cards.tsx";
import { CTA, PageHero, SectionTitle } from "../../shared/SiteComponents.tsx";
import { fixedPriceWebsitePackages, websitePlans } from "./packages.ts";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
} from "../../shared/siteContent.ts";
import { AppLink } from "../../routing/Router.tsx";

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
      text={
        <>
          Professional, accessible websites for businesses, charities, associations and sole traders
          in Greater Manchester and across the North. Managed plans with hosting start at{" "}
          <span className="price-highlight">{WEBSITE_PLAN_STARTING_PRICE}</span> a month;
          self-hosted builds start at{" "}
          <span className="price-highlight">{FIXED_PRICE_WEBSITE_STARTING_PRICE}</span> one-off.
        </>
      }
    />

    <section className="section price-accent" id="plans">
      <div className="container">
        <div id="monthly-plans">
          <div className="managed-plan-heading">
            <SectionTitle
              title="Managed"
              accent="website plans"
              text="Every plan includes hosting, SSL, backups, a contact form and SEO. Choose the pages, email and support that suit you."
            />
          </div>
          <div className="mobile-plan-comparison" aria-label="Monthly website plan comparison">
            <h3>Compare monthly plans</h3>
            <ul>
              {websitePlans.map(({ id, title, price, comparison }) => (
                <li key={id}>
                  <strong>
                    {title} · <span className="price-highlight">{price}</span>/month
                  </strong>
                  <span>{comparison}</span>
                </li>
              ))}
            </ul>
          </div>
          <PlanGrid items={websitePlans} />
          <p className="section-note">
            We confirm any setup fee, minimum term, notice period and estimated build time in
            writing before you commit. Fair-use limits and charges may apply to AI assistant use.
          </p>
        </div>
      </div>
    </section>

    <section className="section band-alt price-accent" id="fixed-price">
      <div className="container">
        <SectionTitle
          title="One-off"
          accent="website builds"
          text="Prefer to pay once? Choose a self-hosted or hosted five-page site, or an editable WordPress website."
        />
        <PlanGrid items={fixedPriceWebsitePackages} />
        <p className="section-note">
          Need help with a domain, email or an existing website?{" "}
          <AppLink to="/ai-consultancy#consultancy-topics">
            Get website hosting and deployment help
          </AppLink>
          .
        </p>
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
