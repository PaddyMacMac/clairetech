import { Button, Eyebrow, Icon } from "./SiteComponents.jsx";
import ResponsiveDetails from "./ResponsiveDetails.jsx";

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

export const ConsultancyStrip = ({ id, icon, label, title, text, to, action }) => (
  <ResponsiveDetails className="client-details consultancy-strip" id={id}>
    <summary className="site-button">
      <Icon name={icon} /> {title}
    </summary>
    <div className="consultancy-strip-content">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <p>{text}</p>
      </div>
      <Button to={to}>{action}</Button>
    </div>
  </ResponsiveDetails>
);
