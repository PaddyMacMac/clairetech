import { PackageGrid } from "../components/PageSections.jsx";
import { Button, CTA, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";
import { fixedPriceWebsitePackages, websitePlans } from "../data/packages.jsx";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  WEBSITE_PLAN_STARTING_PRICE,
} from "../data/siteContent.jsx";
import { InfoDisclosure } from "../components/HomeSections.jsx";

const websiteStandards = [
  [
    "compass",
    "Found in search and AI answers",
    "Clear structure, fast pages and the metadata that Google and AI assistants rely on.",
  ],
  [
    "shield",
    "Accessible and secure",
    "Designed for everyone to use, with SSL, backups and security updates handled for you.",
  ],
  [
    "launch",
    "Fast on every device",
    "Lightweight pages that load quickly on phones, tablets and desktops.",
  ],
  [
    "key",
    "Yours to keep",
    "Your domain, content and code remain yours. There is no lock-in.",
  ],
];

const features = [
  ["Pages", "Up to 5", "Up to 15", "Up to 15"],
  ["Business email", "1 mailbox", "3 mailboxes", "3 mailboxes"],
  ["Monthly content changes", "—", "Included", "Included"],
  ["Monitoring and priority support", "—", "Included", "Included"],
  ["Website assistant", "—", "—", "Included"],
];

const PricingDisclosure = ({ id, icon, title, description, initiallyOpen = false, children }) => (
  <ResponsiveDetails className="pricing-disclosure" id={id} initiallyOpen={initiallyOpen}>
    <summary className="pricing-summary">
      <span className="icon-box">
        <Icon name={icon} />
      </span>
      <span className="pricing-summary-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
    </summary>
    {children}
  </ResponsiveDetails>
);

const WebsitesPage = () => (
  <>
    <PageHero
      title="Website design"
      accent="and hosting"
      text={`Professional, accessible websites for SMEs, charities, associations and sole traders, with hosting, security and support included. From ${WEBSITE_PLAN_STARTING_PRICE} a month, or ${FIXED_PRICE_WEBSITE_STARTING_PRICE} fixed price.`}
    />
    <section className="section packages website-packages" id="plans">
      <div className="container">
        <PricingDisclosure
          id="monthly-plans"
          icon="calendar"
          title="Monthly website plans"
          description="Every plan includes hosting, SSL, backups, a contact form and SEO. Compare pages, email and support."
          initiallyOpen
        >
          <div className="client-plan-comparison">
            <table className="table align-middle">
              <caption className="visually-hidden">Compare monthly website plans</caption>
              <thead>
                <tr>
                  <th scope="col">Plan</th>
                  {websitePlans.map((plan) => (
                    <th scope="col" key={plan.id}>
                      <div className="comparison-plan-heading">
                        <div className="comparison-plan-meta">
                          <span className="icon-box">
                            <Icon name={plan.icon} />
                          </span>
                          <span className="comparison-plan-name">{plan.title}</span>
                        </div>
                        <span className="comparison-plan-audience">{plan.audience}</span>
                        {plan.badge && <span className="comparison-plan-badge">{plan.badge}</span>}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="comparison-price-row">
                  <th scope="row">Monthly price</th>
                  {websitePlans.map((plan) => (
                    <td key={plan.id}>
                      <strong className="comparison-plan-price">{plan.price}</strong>
                      <span className="comparison-plan-period">{plan.period}</span>
                    </td>
                  ))}
                </tr>
                {features.map(([label, ...values]) => (
                  <tr className="comparison-feature-row" key={label}>
                    <th scope="row">{label}</th>
                    {values.map((value, index) => (
                      <td key={websitePlans[index].id}>
                        {value === "Included" && <Icon name="check" className="comparison-check" />}
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="comparison-action-row">
                  <th scope="row">Enquire</th>
                  {websitePlans.map((plan) => (
                    <td key={plan.id}>
                      <Button to={`/contact#${plan.id}`}>{plan.cta}</Button>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="client-plan-cards">
            <PackageGrid items={[websitePlans[1], websitePlans[0], websitePlans[2]]} />
          </div>
          <p className="client-plan-note">
            We confirm any setup fee, minimum term, notice period and estimated build time in
            writing before you commit. Fair-use limits apply to assistant conversations.
          </p>
        </PricingDisclosure>
        <PricingDisclosure
          id="fixed-price"
          icon="key"
          title="Fixed-price website design"
          description="Choose a self-hosted or hosted five-page site, or an editable WordPress website."
          initiallyOpen
        >
          <div className="fixed-price-columns">
            <div className="fixed-price-labels" aria-hidden="true">
              <span>Plan</span>
              <span>One-off price</span>
              <span>What's included</span>
              <span>Enquire</span>
            </div>
            {fixedPriceWebsitePackages.map((plan) => (
              <ResponsiveDetails className="fixed-price-plan card-disclosure" key={plan.id}>
                <summary className="fixed-price-heading">
                  <div className="fixed-price-meta">
                    <span className="icon-box">
                      <Icon name={plan.icon} />
                    </span>
                    <div className="fixed-price-name">
                      <span className="fixed-price-tag">{plan.tag}</span>
                      <h3>{plan.title}</h3>
                    </div>
                  </div>
                  <p>{plan.audience}</p>
                </summary>
                <div className="fixed-price-amount">
                  <strong className="comparison-plan-price">{plan.price}</strong>
                  <span className="comparison-plan-period">{plan.period}</span>
                </div>
                <ul className="checklist">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <Icon name="check" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="fixed-price-action">
                  <Button to={`/contact#${plan.id}`}>{plan.cta}</Button>
                </div>
              </ResponsiveDetails>
            ))}
          </div>
        </PricingDisclosure>
        <p className="website-help">
          Need help with a domain, email or an existing website?{" "}
          <AppLink to="/ai-consultancy#consultancy-topics">
            Get website hosting and deployment help
          </AppLink>
          .
        </p>
      </div>
    </section>
    <section className="section home-band" id="website-standards">
      <div className="container">
        <SectionTitle
          title="Built for today’s search,"
          accent="and tomorrow’s AI"
          text="Visitors now arrive from search engines and AI assistants. Every plan is built to be understood by both."
        />
        <InfoDisclosure
          icon="web"
          summary="Standards for every website"
          items={websiteStandards}
          variant="pillar"
          label="Standards for every website"
        />
      </div>
    </section>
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
