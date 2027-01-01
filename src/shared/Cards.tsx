type Steps = readonly (readonly string[])[];
type PriceDetails = Readonly<{ prefix?: string; amount: string; period?: string }>;
type Plan = Readonly<{
  id: string;
  featured?: boolean;
  badge?: string;
  tag?: string;
  icon: string;
  title: string;
  price: string;
  priceNote?: string;
  period?: string;
  audience: string;
  steps?: Steps;
  items: readonly string[];
  terms?: readonly string[];
  prominentTerms?: boolean;
  cta: string;
}>;
import Disclosure from "./Disclosure.tsx";
import { Icon } from "./Icon.tsx";
import { Button, toneAt } from "./SiteComponents.tsx";

// Amounts such as "£65" are shown large; wording such as "Quoted after scoping" is smaller.
const Price = ({ prefix, amount, period }: PriceDetails) => (
  <>
    {prefix && <span>{prefix}</span>}
    <strong className={amount.startsWith("£") ? "price-amount" : "price-quote"}>{amount}</strong>
    {period && <span>{period}</span>}
  </>
);

// A compact card: icon and title, optional label, price and action.
export const FeatureCard = ({
  id,
  icon,
  title,
  tag,
  price,
  text,
  action,
  tone,
  priceNote,
}: Readonly<{
  id?: string;
  icon: string;
  title: string;
  tag?: string;
  price?: PriceDetails;
  priceNote?: string;
  text: React.ReactNode;
  action?: { to: string; label: string };
  tone: string;
}>) => (
  <article id={id} className="feature-card tone" data-tone={tone}>
    <header className="feature-card-head">
      <span className="icon-box">
        <Icon name={icon} />
      </span>
      <div>
        {tag && <p className="card-tag">{tag}</p>}
        <h3>{title}</h3>
      </div>
    </header>
    {price && (
      <p className="price-line">
        <Price {...price} />
        {priceNote && <span className="price-note">{priceNote}</span>}
      </p>
    )}
    <p className="feature-card-text">{text}</p>
    {action && (
      <div className="card-action">
        <Button to={action.to}>{action.label}</Button>
      </div>
    )}
  </article>
);

export const FeatureGrid = ({
  children,
  columns = 3,
}: React.PropsWithChildren<{ columns?: number }>) => (
  <div className="feature-grid" data-columns={columns}>
    {children}
  </div>
);

const PlanSteps = ({ steps }: { steps: Steps }) => (
  <ol className="plan-steps" aria-label="How it works">
    {steps.map(([icon, label]) => (
      <li key={label}>
        <span className="icon-box">
          <Icon name={icon} />
        </span>
        <span>{label}</span>
      </li>
    ))}
  </ol>
);

// A pricing card. The head (label, name, price) stays visible when a phone
// collapses the rest.
const PlanCard = ({ plan, tone }: { plan: Plan; tone: string }) => (
  <Disclosure
    className={plan.featured ? "plan-card tone is-featured" : "plan-card tone"}
    data-tone={tone}
    summaryClassName="plan-card-head"
    summary={
      <>
        {plan.badge && (
          <span className="plan-badge">
            <Icon name="spark" />
            {plan.badge}
          </span>
        )}
        {plan.tag && <span className="card-tag">{plan.tag}</span>}
        <h3>
          <span className="icon-box">
            <Icon name={plan.icon} />
          </span>
          {plan.title}
        </h3>
        <span className="price-line">
          <Price amount={plan.price} period={plan.period} />
          {plan.priceNote && <span className="price-note">{plan.priceNote}</span>}
        </span>
        <span className="plan-card-preview">{plan.audience}</span>
      </>
    }
  >
    <div className="plan-card-body">
      <p className="plan-card-audience">{plan.audience}</p>
      {plan.steps && <PlanSteps steps={plan.steps} />}
      <ul className="checklist">
        {plan.items.map((item) => (
          <li key={item}>
            <Icon name="check" />
            {item}
          </li>
        ))}
      </ul>
      {plan.terms?.map((term) => (
        <p
          className={plan.prominentTerms ? "plan-card-terms is-prominent" : "plan-card-terms"}
          key={term}
        >
          {term}
        </p>
      ))}
      <div className="card-action">
        <Button to={`/contact#${plan.id}`} variant={plan.featured ? "primary" : undefined}>
          {plan.cta}
        </Button>
      </div>
    </div>
  </Disclosure>
);

export const PlanGrid = ({ items }: { items: readonly Plan[] }) => (
  <div className="plan-grid" data-columns={items.length}>
    {items.map((plan, index) => (
      <PlanCard plan={plan} tone={toneAt(index)} key={plan.id} />
    ))}
  </div>
);
