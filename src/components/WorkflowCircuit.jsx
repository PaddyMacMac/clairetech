import { useId } from "react";
import { circuitWaveMask } from "./AiCircuitBoard.jsx";
import { Icon } from "./SiteComponents.jsx";

export default function WorkflowCircuit({ title, listLabel, steps, caption, footer }) {
  const titleId = useId();

  return (
    <section
      className="workflow-circuit"
      aria-labelledby={titleId}
      style={{ "--wave-mask": circuitWaveMask }}
    >
      <div className="workflow-circuit-header">
        <h3 id={titleId}>
          <span className="status-dot" aria-hidden="true" />
          {title}
        </h3>
        {caption && <span>{caption}</span>}
      </div>
      <ol className="workflow-circuit-steps" aria-label={listLabel}>
        {steps.map(({ label, icon, text, status, statusIcon, highlight }, index) => (
          <li key={label} style={{ "--workflow-step": index }}>
            {index > 0 && (
              <div className="workflow-circuit-connector" aria-hidden="true">
                <span className="ai-map-segment">
                  <span className="ai-map-vector-pulse" />
                </span>
                <span className="ai-map-spark" />
              </div>
            )}
            <div className="workflow-circuit-node" data-highlight={highlight || undefined}>
              <Icon name={icon} />
              <div className="workflow-circuit-copy">
                <span className="workflow-circuit-label">
                  0{index + 1} / {label}
                </span>
                <strong>{text}</strong>
              </div>
              {status && <span className="workflow-circuit-status">{status}</span>}
              {statusIcon && <Icon className="workflow-circuit-status-icon" name={statusIcon} />}
            </div>
          </li>
        ))}
      </ol>
      {footer && (
        <div className="workflow-circuit-footer">
          {footer.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}
    </section>
  );
}
