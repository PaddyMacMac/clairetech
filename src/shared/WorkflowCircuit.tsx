type Circuit = Readonly<{
  listLabel: string;
  steps: readonly Readonly<{
    label: string;
    icon: string;
    text: string;
    extra?: React.ReactNode;
  }>[];
  tone?: string;
  paired?: boolean;
}>;
import { useCallback } from "react";
import Disclosure from "./Disclosure.tsx";
import { Icon } from "./Icon.tsx";
import { toneAt } from "./SiteComponents.tsx";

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

export const useWorkflowAnimation = () =>
  useCallback((list: HTMLOListElement | HTMLUListElement | null) => {
    if (!list) return;

    let frame = 0;
    const start = () => {
      list.dataset.workflowStarted = "";
      if (typeof list.getAnimations !== "function") return;
      frame = requestAnimationFrame((time) => {
        for (const animation of list.getAnimations({ subtree: true })) {
          if (
            "animationName" in animation &&
            animation.animationName === "workflow-connector-wave" &&
            animation.playState === "running"
          ) {
            animation.startTime = time;
          }
        }
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      start();
      observer.disconnect();
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

export const WorkflowConnector = ({ paired = false }) => (
  <div
    className={paired ? "workflow-circuit-connector is-paired" : "workflow-circuit-connector"}
    aria-hidden="true"
    style={{ "--wave-mask": circuitWaveMask }}
  >
    {(paired ? [0, 1] : [0]).map((line) => (
      <span className="ai-map-segment" key={line}>
        <span className="ai-map-vector-pulse" />
      </span>
    ))}
    <span className="ai-map-spark" />
  </div>
);

// Numbered steps joined by connectors. A pulse and a spark travel down the
// steps in turn, and each step flashes as the spark arrives.
export default function WorkflowCircuit({ listLabel, steps, tone, paired = false }: Circuit) {
  const stepsRef = useWorkflowAnimation();

  return (
    <section aria-label={listLabel}>
      <ol className="workflow-circuit-steps" data-tone={tone} ref={stepsRef}>
        {steps.map(({ label, icon, text, extra }, index) => (
          <li key={label} style={{ "--workflow-step": index }}>
            {index > 0 && <WorkflowConnector paired={paired} />}
            <div className="workflow-circuit-node tone" data-tone={tone ?? toneAt(index)}>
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
export const WorkflowCard = ({
  id,
  icon,
  title,
  ...circuit
}: Circuit & { id?: string; icon: string; title: string }) => (
  <Disclosure
    id={id}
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
