import { AppLink } from "../routing/Router.jsx";
import { services as sourceServices } from "../data/siteContent.jsx";
import { ServiceFlow } from "./Infographics.jsx";
import {
  Button,
  CTA,
  Eyebrow,
  Icon,
  SectionTitle,
} from "./SiteComponents.jsx";

const serviceShortNames = [
  "AI & document search",
  "Automation & reporting",
  "Bespoke Java applications",
  "Managed websites",
  "Modernise & support",
  "AI consultancy",
];
const serviceIcons = ["ai", "automation", "webapp", "web", "maintenance", "consultancy"];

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
    text: "Answer common questions faster, connect customer records and cut repeat admin.",
    example: "Enquiry → AI draft → human review",
  },
  {
    name: "Builders & trade businesses",
    icon: "trade",
    text: "Win local enquiries, organise quote requests and keep jobs visible.",
    example: "Website → quote request → job tracker",
  },
  {
    name: "Charities & NGOs",
    icon: "charity",
    text: "Turn policies and guidance into instant answers, and bring reporting together.",
    example: "Documents → search → trusted answers",
  },
  {
    name: "Clubs & associations",
    icon: "members",
    text: "Make membership, rotas and payments easier to manage, with less admin for volunteers.",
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
const deliveryIcons = ["search", "validate", "launch", "support"];
const deliveryOutputs = [
  "A shared brief",
  "An evaluated approach",
  "A working solution",
  "A supported system",
];

const termsNote =
  "Terms, notice period and any extras are confirmed in writing before you start.";

const packages = [
  {
    id: "essentials",
    icon: "web",
    tag: "MANAGED WEBSITE",
    title: "Website Essentials",
    audience:
      "A professional website, fully managed, for trades, clubs and small businesses.",
    price: "£29",
    period: "per month",
    items: [
      "Up to 5 custom-designed pages",
      "Hosting, SSL and secure backups",
      "Domain and one business email",
      "Mobile-friendly and search-ready",
      "Security updates and email support",
    ],
    terms: [termsNote],
    steps: [
      ["web", "Agree the content"],
      ["code", "Build & review"],
      ["cloud", "Launch & host"],
    ],
    cta: "Choose Website Essentials",
  },
  {
    id: "business",
    icon: "web",
    tag: "MANAGED WEBSITE",
    title: "Website Business",
    audience:
      "For businesses that want regular updates, more pages and enquiry forms.",
    price: "£59",
    period: "per month",
    items: [
      "Up to 15 pages with enquiry forms",
      "Three business mailboxes",
      "Monthly content changes included",
      "Uptime monitoring and monthly report",
      "Analytics set-up and priority support",
    ],
    terms: [termsNote],
    steps: [
      ["web", "Agree the content"],
      ["code", "Build & review"],
      ["cloud", "Launch & host"],
    ],
    cta: "Choose Website Business",
  },
  {
  "id": "wordpress",
  "icon": "wordpress",
  "tag": "FIXED-PRICE WEBSITE",
  "title": "WordPress website",
  "audience": "For businesses that want to edit everyday website content themselves.",
  "price": "£249",
  "period": "first year",
  "items": [
    "Responsive WordPress business website",
    "Page count agreed before the build",
    "Company email setup; mailbox requirements agreed",
    "SSL and 12 months of hosting",
    "Walkthrough of website editing"
  ],
  "terms": [
    "Hosting and email renewals after year one are priced separately and agreed before you commit. Domain registration, premium themes or plugins, e-commerce, copywriting, migrations and ongoing maintenance are excluded unless quoted."
  ],
  "steps": [
    [
      "web",
      "Agree the content"
    ],
    [
      "code",
      "Build & review"
    ],
    [
      "cloud",
      "Launch & handover"
    ]
  ],
  "cta": "Choose the WordPress website"
},
  {
  "id": "static",
  "icon": "web",
  "tag": "FIXED-PRICE WEBSITE",
  "title": "Static website",
  "audience": "For a straightforward business website with occasional content changes.",
  "price": "£199",
  "period": "first year",
  "items": [
    "Custom-designed website, up to 5 pages",
    "Responsive phone, tablet and desktop layouts",
    "12 months of website hosting",
    "Content and scope agreed before the build"
  ],
  "terms": [
    "Domain registration, company email, copywriting and post-launch changes are excluded unless quoted. Hosting renewal after year one is priced separately. This package does not include a content editor."
  ],
  "steps": [
    [
      "web",
      "Agree the content"
    ],
    [
      "code",
      "Build & review"
    ],
    [
      "cloud",
      "Launch & handover"
    ]
  ],
  "cta": "Choose the static website"
},
  {
    id: "pilot",
    icon: "ai",
    tag: "BEST PLACE TO START",
    title: "AI Pilot",
    audience:
      "A working AI assistant on your own documents, so you see the result before committing.",
    price: "£750",
    period: "one-off",
    items: [
      "Free 30-minute scoping call",
      "Assistant built on up to 50 of your documents",
      "Every answer shows its source",
      "Private, locally hosted option",
      "Delivered in about two weeks",
      "Fee credited against a full build",
    ],
    terms: [
      "Suited to documents you are able to share. Hosting costs for a full build are agreed before you commit.",
    ],
    steps: [
      ["documents", "Choose your documents"],
      ["ai", "Build the assistant"],
      ["validate", "Test with real questions"],
    ],
    cta: "Choose the AI Pilot",
    featured: true,
  },
  {
    id: "custom",
    icon: "code",
    tag: "BESPOKE BUILD",
    title: "Custom build",
    audience:
      "Web apps, automation, AI and integrations, built around how you work.",
    price: "From £2,500",
    period: "fixed price",
    items: [
      "Fixed price agreed before we start",
      "Secure UK or EU cloud hosting",
      "Integrates with your existing tools",
      "Optional monthly support plan",
      "Code and data owned by you",
    ],
    terms: [
      "The price depends on features, users and data, and is confirmed in a written quote after a free call.",
    ],
    steps: [
      ["people", "Agree the scope"],
      ["code", "Build & test"],
      ["cloud", "Launch & support"],
    ],
    cta: "Discuss a custom build",
  },
  {
  "id": "java-web",
  "icon": "webapp",
  "tag": "BESPOKE JAVA DEVELOPMENT",
  "title": "Java web applications",
  "audience": "Business applications delivered through your browser, built around your workflows and users.",
  "price": "Quoted",
  "period": "after scoping",
  "items": [
    "Java and Spring Boot back end",
    "React interfaces and role-based access",
    "Database design and API integration",
    "Automated testing and deployment",
    "Documentation and handover"
  ],
  "terms": [
    "Features, users, integrations and delivery milestones are agreed in a written specification. Hosting, third-party services and ongoing support are priced separately."
  ],
  "steps": [
    [
      "people",
      "Define requirements"
    ],
    [
      "code",
      "Build & test"
    ],
    [
      "cloud",
      "Deploy & support"
    ]
  ],
  "cta": "Discuss a Java web application"
},
  {
  "id": "java-desktop",
  "icon": "desktop",
  "tag": "BESPOKE JAVA DEVELOPMENT",
  "title": "Java desktop applications",
  "audience": "Purpose-built desktop tools for data processing, reporting and repeatable business tasks.",
  "price": "Quoted",
  "period": "after scoping",
  "items": [
    "Java desktop interface tailored to your process",
    "CSV imports, validation and checked exports",
    "Reporting and database connections",
    "Testing and installation guidance",
    "Documentation and handover"
  ],
  "terms": [
    "Supported operating systems, data formats, installation and update requirements are agreed before development. Licences and ongoing support are priced separately."
  ],
  "steps": [
    [
      "people",
      "Define the task"
    ],
    [
      "code",
      "Build & validate"
    ],
    [
      "check",
      "Install & hand over"
    ]
  ],
  "cta": "Discuss a Java desktop application"
},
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
        text="Working with small businesses, sole traders and community organisations across Greater Manchester and the North. Practical solutions, explained in plain English."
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
          <Icon name="forward" />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="delivery-output">{deliveryOutputs[index]}</span>
      </article>
    ))}
  </div>
);

const PackageGraphic = ({ steps }) => (
  <ol className="package-graphic" aria-label="Package outcome">
    {steps.map(([icon, label], index) => (
      <li key={label}>
        <span className="package-graphic-icon">
          <Icon name={icon} />
        </span>
        <span>{label}</span>
        {index < steps.length - 1 && (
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
        title="Start small. Priced up front."
        text="Choose a managed monthly website or a fixed-price first-year package. The AI Pilot is a one-off fee; bespoke builds are quoted after scoping."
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
            <PackageGraphic steps={item.steps} />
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
          <b>Not sure which option fits?</b> Book a free call. We will
          recommend a starting point and confirm the scope, price and any
          renewals in writing before work begins.
        </span>
      </p>
    </div>
  </section>
);

export const ServiceDetails = () => (
  <>
    <div className="container service-index">
      {services.map((service) => (
        <a className="btn button" key={service.id} href={`#${service.id}`}>
          <Icon name={service.icon} />
          {service.short}
        </a>
      ))}
      <AppLink className="btn button" to="/packages">
        <Icon name="packages" />
        Compare packages
      </AppLink>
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
                  modernise: "hosting",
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
    <section className="section packages"><div className="container"><SectionTitle label="PACKAGES & PRICING" title="Choose your starting point." text="Compare monthly website plans, fixed-price website offers and bespoke Java or AI development options." /><Button to="/packages">View packages &amp; prices</Button></div></section>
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
    <CTA />
  </>
);

