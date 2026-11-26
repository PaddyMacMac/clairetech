import { tickerServices, tickerSkills } from "../data/ticker.jsx";
import { Icon } from "./Icon.jsx";

const Row = ({ items, label, reverse = false }) => (
  <div className={reverse ? "ticker-row ticker-row-skills" : "ticker-row"}>
    <ul className="ticker-list" aria-label={label}>
      {items.map((item) => (
        <li key={item.label ?? item}>
          {item.icon && <Icon name={item.icon} />}
          {item.label ?? item}
        </li>
      ))}
    </ul>
    <ul className="ticker-list" aria-hidden="true">
      {items.map((item) => (
        <li key={item.label ?? item}>
          {item.icon && <Icon name={item.icon} />}
          {item.label ?? item}
        </li>
      ))}
    </ul>
  </div>
);

// Two slowly scrolling rows under the hero: what we do, and what we build
// with. They pause under the pointer and become static, wrapped lists for
// visitors who ask for reduced motion. The second copy of each row is hidden
// from assistive technology.
const ServiceTicker = () => (
  <section className="ticker" aria-label="What we do and what we build with">
    <Row items={tickerServices} label="Our services" />
    <Row items={tickerSkills} label="Our skills" reverse />
  </section>
);

export default ServiceTicker;
