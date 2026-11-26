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
      accent="with hosting included"
      text={`Professional, accessible websites for small businesses, charities, associations and sole traders, with hosting, security and support included. From ${WEBSITE_PLAN_STARTING_PRICE} a month, or ${FIXED_PRICE_WEBSITE_STARTING_PRICE} fixed price.`}
    />

    <section className="section" id="plans">
      <div className="container">
        <div id="monthly-plans">
          <SectionTitle
            title="Managed"
            accent="website plans"
            text="Every plan includes hosting, SSL, backups, a contact form and SEO. Choose the pages, email and support that suit you."
          />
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
      <InfoGrid items={websiteStandards} label="Standards for every website" icon="web" />
    </Band>

    <CTA
      id="website-plan-cta"
      title="Not sure which plan fits?"
      text="Tell us about your organisation. We’ll recommend the right option and confirm the price in writing."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default WebsitesPage;
