import Disclosure from "./Disclosure.jsx";
import { Icon } from "./Icon.jsx";
import { toneAt } from "./SiteComponents.jsx";

// A wavy line clipped into the pulse that travels along each connector.
const waveSamples = Array.from({ length: 41 }, (_, index) => {
  const progress = index / 40;
  const amplitude = Math.sin(progress * Math.PI) * 36;
  return [progress * 100, 50 - Math.sin(progress * 4 * Math.PI) * amplitude];
});
const circuitWaveMask = `polygon(${[
  ...waveSamples.map(([x, y]) => `${x}% ${(y - 5).toFixed(2)}%`),
  ...[...waveSamples].reverse().map(([x, y]) => `${x}% ${(y + 5).toFixed(2)}%`),
].join(", ")})`;

// Numbered steps joined by connectors. A pulse and a spark travel down the
// steps in turn, and each step flashes as the spark arrives.
export default function WorkflowCircuit({ listLabel, steps }) {
  return (
    <section
      className="workflow-circuit"
      aria-label={listLabel}
      style={{ "--wave-mask": circuitWaveMask }}
    >
      <ol className="workflow-circuit-steps">
        {steps.map(({ label, icon, text, extra }, index) => (
          <li key={label} style={{ "--workflow-step": index }}>
            {index > 0 && (
              <div className="workflow-circuit-connector" aria-hidden="true">
                <span className="ai-map-segment">
                  <span className="ai-map-vector-pulse" />
                </span>
                <span className="ai-map-spark" />
              </div>
            )}
            <div className="workflow-circuit-node tone" data-tone={toneAt(index)}>
              <Icon name={icon} />
              <div className="workflow-circuit-copy">
                <span className="workflow-circuit-label">
                  0{index + 1} / {label}
                </span>
                <strong>{text}</strong>
                {extra}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// A framed card holding a circuit; it collapses on phones.
export const WorkflowCard = ({ icon, title, ...circuit }) => (
  <Disclosure
    className="panel workflow-card"
    summaryClassName="panel-head"
    summary={
      <>
        <span className="icon-box">
          <Icon name={icon} />
        </span>
        <h3>{title}</h3>
      </>
    }
  >
    <WorkflowCircuit {...circuit} />
  </Disclosure>
);
