import {
  services as sourceServices,
  staticWebsiteFeatures,
  wordpressPackageFeatures,
  wordpressPackageTerms,
} from "../data/siteContent.jsx";
import { ConnectionMap, ServiceFlow } from "./Infographics.jsx";
import {
  Button,
  CTA,
  Eyebrow,
  Icon,
  SectionTitle,
} from "./SiteComponents.jsx";

const serviceShortNames = [
  "Websites & WordPress",
  "Reliable web hosting",
  "Email on your domain",
  "Business tools & web apps",
  "Desktop & data tools",
  "Connected information",
  "Cloud & delivery",
  "Ongoing improvements",
  "Practical AI",
];
const serviceIcons = [
  "web",
  "cloud",
  "mail",
  "code",
  "code",
  "data",
  "cloud",
  "shield",
  "spark",
];

export const services = sourceServices.map((service, index) => ({
  ...service,
  short: serviceShortNames[index],
  icon: serviceIcons[index],
  items: [service.text],
}));

const sectors = [
  {
    name: "Businesses & sole traders",
    icon: "flow",
    text: "Capture enquiries, connect customer records and cut repeat admin.",
    example: "Enquiry → review → follow-up",
  },
  {
    name: "Builders & trade businesses",
    icon: "web",
    text: "Show your work, organise quote requests and keep jobs visible.",
    example: "Website → quote request → job tracker",
  },
  {
    name: "Charities & NGOs",
    icon: "data",
    text: "Bring reporting, volunteer coordination and approved knowledge together.",
    example: "Clean records → reports → clearer decisions",
  },
  {
    name: "Clubs & associations",
    icon: "code",
    text: "Make membership, events and communication easier to manage.",
    example: "Member portal → bookings → renewals",
  },
];

const deliverySteps = [
  [
    "Discover",
    "Understand the problem, the people and the tools already in place. Agree what a useful result looks like.",
  ],
  [
    "Prove",
    "Choose the smallest valuable improvement. Test the approach and assumptions before a wider build.",
  ],
  [
    "Build & launch",
    "Develop, test and deploy with clear checkpoints, documentation and handover.",
  ],
  [
    "Maintain & improve",
    "Agree hosting, backups and support. Review usage and prioritise the next improvement.",
  ],
];
const deliveryIcons = ["compass", "spark", "code", "cloud"];
const deliveryOutputs = [
  "A shared brief",
  "An evaluated approach",
  "A working solution",
  "A supported system",
];

const packages = [
  {
    id: "wordpress",
    icon: "web",
    tag: "FIRST-YEAR WORDPRESS OFFER",
    title: "WordPress website",
    audience:
      "For businesses that want a professional website and the ability to update everyday content themselves.",
    price: "£249",
    period: "first year",
    items: wordpressPackageFeatures,
    terms: wordpressPackageTerms.map(
      ([label, text]) => `${label}: ${text}`,
    ),
    cta: "Ask about the WordPress offer",
    featured: true,
  },
  {
    id: "static",
    icon: "web",
    tag: "FIRST-YEAR STATIC WEBSITE OFFER",
    title: "Simple static website",
    audience:
      "For a clear online presence with up to five pages and occasional content changes.",
    price: "£199",
    period: "first year",
    items: staticWebsiteFeatures,
    terms: [
      "Domain registration, company email, copywriting and changes after launch are not included unless agreed in your quote. Hosting renewal after the first year is priced separately.",
    ],
    cta: "Ask about the static website",
    featured: false,
  },
];

const packageSteps = [
  ["web", "Agree the content"],
  ["code", "Build & review"],
  ["cloud", "Launch & handover"],
];

export const Sectors = () => (
  <section className="section sectors">
    <div className="container">
      <SectionTitle
        label="MADE FOR ORGANISATIONS LIKE YOURS"
        title={
          <>
            Local understanding.
            <br />
            Lasting usefulness.
          </>
        }
        text="Working with SMEs, sole traders and community organisations across Greater Manchester, the North West and North East. Practical solutions, explained in plain English."
      />
      <div className="sector-grid">
        {sectors.map((sector) => (
          <article key={sector.name}>
            <Icon name={sector.icon} />
            <h3>{sector.name}</h3>
            <p>{sector.text}</p>
            <span>{sector.example}</span>
          </article>
        ))}
      </div>
      <p className="small">
        Illustrative use cases. Each project is scoped around your organisation,
        budget and data.
      </p>
    </div>
  </section>
);

export const Process = () => (
  <div
    className="process delivery-infographic"
    role="list"
    aria-label="Project delivery stages"
  >
    {deliverySteps.map(([title, description], index) => (
      <article key={title} role="listitem">
        <div className="step-num">
          <span>0{index + 1}</span>
          <span className="delivery-icon">
            <Icon name={deliveryIcons[index]} />
          </span>
          <Icon name="arrow" />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="delivery-output">{deliveryOutputs[index]}</span>
      </article>
    ))}
  </div>
);

const PackageGraphic = () => (
  <ol className="package-graphic" aria-label="Package outcome">
    {packageSteps.map(([icon, label], index) => (
      <li key={label}>
        <span className="package-graphic-icon">
          <Icon name={icon} />
        </span>
        <span>{label}</span>
        {index < packageSteps.length - 1 && (
          <span className="package-step-arrow" aria-hidden="true">
            →
          </span>
        )}
      </li>
    ))}
  </ol>
);

export const Packages = () => (
  <section className="section packages" id="packages">
    <div className="container">
      <SectionTitle
        label="SIMPLE, VISIBLE PRICING"
        title="Two straightforward website options."
        text="Compare WordPress and static website packages. Bespoke software, integrations and ongoing support are scoped and quoted separately."
      />
      <div className="package-grid">
        {packages.map((item) => (
          <article
            className={`card package ${item.featured ? "featured" : ""}`}
            key={item.title}
          >
            <span className="tag">
              <Icon name={item.icon} />
              {item.tag}
            </span>
            <h3>{item.title}</h3>
            <p className="package-audience">{item.audience}</p>
            <PackageGraphic />
            <div className="plan-price">
              <strong>{item.price}</strong>
              {item.period && <span>{item.period}</span>}
            </div>
            <ul className="checklist">
              {item.items.map((feature) => (
                <li key={feature}>
                  <Icon name="check" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="package-terms">
              {item.terms.map((term) => (
                <p className="small" key={term}>
                  {term}
                </p>
              ))}
            </div>
            <Button to={`/contact#${item.id}`}>{item.cta}</Button>
          </article>
        ))}
      </div>
      <p className="package-guidance">
        <Icon name="help" />
        <span>
          <b>Not sure which option fits?</b> We confirm the scope, included
          services, renewal costs and any extras in writing before work begins.
          Larger websites and custom applications are quoted separately.
        </span>
      </p>
    </div>
  </section>
);

export const ServiceDetails = () => (
  <>
    <div className="container service-index">
      {services.map((service) => (
        <a key={service.id} href={`#${service.id}`}>
          <Icon name={service.icon} />
          {service.short}
        </a>
      ))}
      <a href="#packages">
        <Icon name="briefcase" />
        Compare packages
      </a>
    </div>
    <section className="container service-details">
      {services.map((service, index) => (
        <article
          id={service.id}
          key={service.id}
          className="service-detail"
        >
          <div>
            <Eyebrow>
              0{index + 1} / {service.short}
            </Eyebrow>
            <h2>{service.title}</h2>
            <p>{service.detail}</p>
            <Button>Discuss this service</Button>
          </div>
          <div className="detail-panel">
            <Icon name={service.icon} />
            <h3>{service.short}</h3>
            <ul className="checklist">
              {service.items.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
            <ServiceFlow
              kind={
                {
                  web: "websites",
                  app: "software",
                  "desktop-data-tools": "software",
                  data: "databases",
                  cloud: "hosting",
                  care: "hosting",
                }[service.id] || service.id
              }
            />
            <p className="small">
              Discovery, delivery and support scoped together.
            </p>
          </div>
        </article>
      ))}
    </section>
  </>
);

export const IntroSections = () => (
  <>
    <ConnectionMap />
    <Sectors />
    <section className="section">
      <div className="container">
        <SectionTitle
          label="FROM IDEA TO EVERYDAY USE"
          title="One clear path forward."
        />
        <Process />
      </div>
    </section>
    <Packages />
    <CTA />
  </>
);
