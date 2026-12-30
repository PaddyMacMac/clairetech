import { tickerServices } from "./ticker.ts";
import { skills } from "../../shared/siteContent.ts";
import { Icon } from "../../shared/Icon.tsx";

const Row = ({
  items,
  label,
  reverse = false,
}: {
  items: readonly (string | { label: string; icon: string })[];
  label: string;
  reverse?: boolean;
}) => {
  const entries = items.map((entry) => {
    const { label, icon } = typeof entry === "string" ? { label: entry, icon: undefined } : entry;
    return (
      <li key={label}>
        {icon && <Icon name={icon} />}
        {label}
      </li>
    );
  });

  return (
    <div className={reverse ? "ticker-row ticker-row-skills" : "ticker-row"}>
      <ul className="ticker-list" aria-label={label}>
        {entries}
      </ul>
      <ul className="ticker-list" aria-hidden="true">
        {entries}
      </ul>
    </div>
  );
};

// Two slowly scrolling rows under the hero: what we do, and what we build
// with. They pause under the pointer and become static, wrapped lists for
// visitors who ask for reduced motion. The second copy of each row is hidden
// from assistive technology.
const ServiceTicker = () => (
  <section className="ticker" aria-label="What we do and what we build with">
    <Row items={tickerServices} label="Our services" />
    <Row items={skills} label="Our skills" reverse />
  </section>
);

export default ServiceTicker;
