import { serviceAreas } from "../data/siteContent.jsx";
import { Icon } from "./Icon.jsx";
import { useRouter } from "../routing/Router.jsx";
import { SectionTitle, toneAt } from "./SiteComponents.jsx";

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

// On phones a card group sits behind one toggle; larger screens show it in full.
export const GroupDisclosure = ({ label, icon, children }) => {
  const { isPhone } = useRouter();

  if (!isPhone) return children;

  return (
    <details className="group-disclosure">
      <summary className="group-toggle">
        <Icon name={icon} />
        {label}
      </summary>
      {children}
    </details>
  );
};

// A grid of icon cards. Three or six cards sit in threes, other counts in fours.
export const InfoGrid = ({ items, label, icon, numbered = false }) => (
  <GroupDisclosure label={label} icon={icon}>
    <ul className="info-grid" data-columns={items.length % 3 === 0 ? 3 : 4} aria-label={label}>
      {items.map(([itemIcon, title, text], index) => (
        <li className="info-card tone" data-tone={toneAt(index)} key={title}>
          <span className="icon-box">
            <Icon name={itemIcon} />
          </span>
          <div>
            {numbered && <span className="info-step">0{index + 1}</span>}
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </GroupDisclosure>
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

// A titled page section holding one group of cards.
export const Band = ({ id, alt = false, label, title, accent, text, children }) => (
  <section className={alt ? "section band band-alt" : "section band"} id={id}>
    <div className="container">
      <SectionTitle label={label} title={title} accent={accent} text={text} />
      {children}
    </div>
  </section>
);
