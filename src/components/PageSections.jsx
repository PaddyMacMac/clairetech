import { Button, Eyebrow, Icon, SectionTitle } from "./SiteComponents.jsx";
import { HOURLY_RATE, VAT_NOTE } from "../data/siteContent.jsx";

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

export const Sectors = () => (
  <section className="section sectors">
    <div className="container">
      <SectionTitle
        label="MADE FOR ORGANISATIONS LIKE YOURS"
        title="Local understanding."
        accent="Lasting usefulness."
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


export const PackageGrid = ({ items, columns = 3 }) => (
  <div className={`package-grid package-grid-${columns}`}>
    {items.map((item) => (
      <article
        className={`card package ${item.featured ? "featured" : ""}`}
        key={item.id}
      >
        {item.badge && (
          <span className="package-badge">
            <Icon name="spark" />
            {item.badge}
          </span>
        )}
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
        {item.terms?.length > 0 && (
          <div className="package-terms">
            {item.terms.map((term) => (
              <p className="small" key={term}>
                {term}
              </p>
            ))}
          </div>
        )}
        <Button to={`/contact#${item.id}`}>{item.cta}</Button>
      </article>
    ))}
  </div>
);

export const PriceNote = () => (
  <p className="price-note">
    <Icon name="check" />
    <span>{VAT_NOTE}</span>
  </p>
);

export const ConsultancyStrip = ({ title, text }) => (
  <aside className="consultancy-strip">
    <div>
      <Eyebrow>PREFER TO BUILD IT YOURSELF?</Eyebrow>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
    <Button to="/ai-consultancy" light>
      AI consultancy at {HOURLY_RATE}/hour
    </Button>
  </aside>
);
