import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { PlanGrid } from "../components/Cards.jsx";
import { CTA, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { fixedPriceWebsitePackages, websitePlans } from "../data/packages.jsx";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
} from "../data/siteContent.jsx";
import { AppLink } from "../routing/Router.jsx";

const websiteStandards = [
  [
    "compass",
    "Found in search & AI answers",
    "Clear structure, fast pages and the metadata that Google and AI assistants rely on.",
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
      title="Business websites"
      accent="built around you"
      text={`Professional, accessible websites for businesses, charities, associations and sole traders in Greater Manchester and across the North. Managed plans with hosting start at ${WEBSITE_PLAN_STARTING_PRICE} a month; self-hosted builds start at ${FIXED_PRICE_WEBSITE_STARTING_PRICE} one-off.`}
    />

    <section className="section" id="plans">
      <div className="container">
        <div id="monthly-plans">
          <SectionTitle
            title="Managed"
            accent="website plans"
            text="Every plan includes hosting, SSL, backups, a contact form and SEO. Choose the pages, email and support that suit you."
          />
          <div className="mobile-plan-comparison" aria-label="Monthly website plan comparison">
            <h3>Compare monthly plans</h3>
            <ul>
              {websitePlans.map(({ id, title, price, comparison }) => (
                <li key={id}>
                  <strong>
                    {title} · {price}/month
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

    <section className="section band-alt" id="fixed-price">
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
      title="Built for today’s search,"
      accent="and tomorrow’s AI"
      text="Visitors now arrive from search engines and AI assistants. Every plan is built to be understood by both."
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
