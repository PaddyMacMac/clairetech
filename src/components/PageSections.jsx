import { Button, Eyebrow, Icon, SectionTitle } from "./SiteComponents.jsx";
import { HOURLY_RATE, VAT_NOTE } from "../data/siteContent.jsx";
import ResponsiveDetails from "./ResponsiveDetails.jsx";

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

const DeliveryCard = ({ title, icon, text, output, outputLabel = "Outcome", step }) => (
  <article role="listitem">
    <header className="delivery-card-header">
      <span className="icon-box">
        <Icon name={icon} />
      </span>
      <h3>{title}</h3>
      {step && <span className="delivery-card-step">0{step}</span>}
    </header>
    <p>{text}</p>
    <footer className="delivery-card-footer">
      <span className="delivery-output-label">{outputLabel}</span>
      <span className="delivery-output">{output}</span>
    </footer>
  </article>
);

export const Sectors = () => (
  <section className="section sectors">
    <div className="container">
      <SectionTitle
        label="MADE FOR ORGANISATIONS LIKE YOURS"
        title="Local understanding."
        accent="Lasting usefulness."
        text="Working with tradespeople, sole traders and community organisations across Greater Manchester and the North. Practical solutions, explained in plain English."
      />
      <div
        className="process delivery-infographic"
        role="list"
        aria-label="Organisations we work with"
      >
        {sectors.map((sector) => (
          <DeliveryCard
            key={sector.name}
            title={sector.name}
            icon={sector.icon}
            text={sector.text}
            output={sector.example}
            outputLabel="Example workflow"
          />
        ))}
      </div>
      <p className="small">
        Illustrative use cases. Each project is scoped around your organisation, budget and data.
      </p>
    </div>
  </section>
);

export const Process = () => (
  <div className="process delivery-infographic" role="list" aria-label="Project delivery stages">
    {deliverySteps.map(([title, description], index) => (
      <DeliveryCard
        key={title}
        title={title}
        icon={deliveryIcons[index]}
        text={description}
        output={deliveryOutputs[index]}
        step={index + 1}
      />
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
      <ResponsiveDetails
        className={`card package card-disclosure ${item.featured ? "featured" : ""}`}
        key={item.id}
      >
        {item.badge && (
          <span className="package-badge">
            <Icon name="spark" />
            {item.badge}
          </span>
        )}
        <summary className="package-header">
          <span className="tag">{item.tag}</span>
          <h3 className="package-heading">
            <span className="icon-box">
              <Icon name={item.icon} />
            </span>
            {item.title}
          </h3>
        </summary>
        <p className="package-audience">{item.audience}</p>
        <div className="plan-price package-price">
          <strong>{item.price}</strong>
          {item.period && <span>{item.period}</span>}
        </div>
        {item.steps && <PackageGraphic steps={item.steps} />}
        <ul className="checklist">
          {item.items.map((feature) => (
            <li key={feature}>
              <Icon name="check" />
              {feature}
            </li>
          ))}
        </ul>
        <footer className="package-footer">
          {item.terms?.length > 0 && (
            <div className="package-terms">
              {item.terms.map((term) => (
                <p className="small" key={term}>
                  {term}
                </p>
              ))}
            </div>
          )}
          <div className="package-footer-action">
            <Button to={`/contact#${item.id}`}>{item.cta}</Button>
          </div>
        </footer>
      </ResponsiveDetails>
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
    <Button to="/ai-consultancy">AI consultancy at {HOURLY_RATE}/hour</Button>
  </aside>
);
