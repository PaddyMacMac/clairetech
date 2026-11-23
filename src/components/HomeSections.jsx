import { Icon, SectionTitle } from "./SiteComponents.jsx";
import ResponsiveDetails from "./ResponsiveDetails.jsx";
import { serviceAreas } from "../data/siteContent.jsx";

// Short reassurance row shown directly under the hero copy.
export const TrustPoints = ({ items }) => (
  <ul className="trust-points" aria-label="Why clients trust ClaireTech">
    {items.map(([icon, label]) => (
      <li key={label}>
        <Icon name={icon} />
        <span>{label}</span>
      </li>
    ))}
  </ul>
);

// A responsive grid of icon cards. The variant only changes the accent colour.
export const InfoGrid = ({ items, variant = "audience", label, numbered = false }) => (
  <ul className={`info-grid info-grid-${variant}`} aria-label={label}>
    {items.map(([icon, title, text], index) => (
      <li className="info-card" key={title} style={{ "--info-index": index }}>
        <span className="icon-box">
          <Icon name={icon} />
        </span>
        <div>
          {numbered && <span className="info-step">0{index + 1}</span>}
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </li>
    ))}
  </ul>
);

// Collapsible card grid: open on desktop, closed on phones.
export const InfoDisclosure = ({ icon, summary, ...gridProps }) => (
  <ResponsiveDetails className="client-details info-disclosure">
    <summary className="site-button">
      <Icon name={icon} /> {summary}
    </summary>
    <InfoGrid {...gridProps} />
  </ResponsiveDetails>
);

export const ServiceAreaBand = () => (
  <aside className="service-area" aria-label="Where we work">
    <div className="service-area-label">
      <span className="icon-box">
        <Icon name="ukIreland" />
      </span>
      <span>Based in Manchester. Working with clients across</span>
    </div>
    <ul aria-label="Areas we serve">
      {serviceAreas.map((area) => (
        <li key={area}>{area}</li>
      ))}
    </ul>
  </aside>
);

export const HomeBand = ({ id, className = "", label, title, accent, text, children }) => (
  <section className={`section home-band ${className}`} id={id}>
    <div className="container">
      <SectionTitle label={label} title={title} accent={accent} text={text} />
      {children}
    </div>
  </section>
);
