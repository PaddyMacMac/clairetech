import type { Heading } from "./SiteComponents.tsx";
import { Icon } from "./Icon.tsx";
import { SectionTitle, toneAt } from "./SiteComponents.tsx";
import { WorkflowConnector, useWorkflowAnimation } from "./WorkflowCircuit.tsx";

// Short reassurance row shown directly under the hero copy.
export const TrustPoints = ({ items }: { items: readonly (readonly string[])[] }) => (
  <ul className="trust-points" aria-label="Why clients trust ClaireTech">
    {items.map(([icon, label]) => (
      <li key={label}>
        <Icon name={icon} />
        <span>{label}</span>
      </li>
    ))}
  </ul>
);

// A grid of icon cards, shown in full at every screen size. Three or six cards
// sit in threes, other counts in fours; phones show one compact card per row.
// Numbered grids become the animated "how it works" circuit.
export const InfoGrid = ({
  items,
  label,
  numbered = false,
}: {
  items: readonly (readonly string[])[];
  label: string;
  numbered?: boolean;
}) => {
  const stepsRef = useWorkflowAnimation();

  return (
    <ul
      className={numbered ? "info-grid process-circuit workflow-circuit-steps" : "info-grid"}
      data-columns={items.length % 3 === 0 ? 3 : 4}
      aria-label={label}
      ref={numbered ? stepsRef : undefined}
    >
      {items.map(([itemIcon, title, text], index) => (
        <li
          className="info-card tone"
          data-tone={toneAt(index)}
          key={title}
          style={numbered ? { "--workflow-step": index } : undefined}
        >
          {numbered && index > 0 && <WorkflowConnector paired />}
          <span className="icon-box">
            <Icon name={itemIcon} />
          </span>
          <div>
            <h3>
              {numbered && (
                <>
                  <span className="step-number">{`0${index + 1}`}</span>{" "}
                </>
              )}
              {title}
            </h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

// A titled page section holding one group of cards.
export const Band = ({
  id,
  alt = false,
  title,
  accent,
  text,
  children,
}: React.PropsWithChildren<Heading & { id?: string; alt?: boolean }>) => (
  <section className={alt ? "section band-alt" : "section"} id={id}>
    <div className="container">
      <SectionTitle title={title} accent={accent} text={text} />
      {children}
    </div>
  </section>
);
