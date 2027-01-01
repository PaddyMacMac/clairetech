import VectorBaseGlobe from "./globe/VectorBaseGlobe.tsx";
import { Band } from "../../shared/CardGroups.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { vectorBase } from "../work/examples.ts";

const features = [
  [
    "web",
    "Search by meaning",
    "Describe what you need in everyday words and get the closest matches.",
  ],
  ["chat", "AI assistant", "Ask a question and see the records behind the answer."],
  ["flow", "Similar items", "Pick one thing and discover others related to it."],
] as const;

const VectorBaseShowcase = () => (
  <Band
    id="ai-demo"
    alt
    title="See AI search"
    accent="for yourself"
    text="Imagine customers or staff finding the right product, policy or record just by asking. VectorBase is our demo of that idea, using a sample shop. It runs in your browser without a live AI service."
  >
    <div className="vb-show">
      <a
        className="vb-globe"
        href={vectorBase.demo}
        target="_blank"
        rel="noopener"
        aria-label="Open the VectorBase AI search demo"
      >
        <VectorBaseGlobe />
      </a>
      <div>
        <ul className="benefit-list">
          {features.map(([icon, title, text]) => (
            <li key={title}>
              <span className="icon-box">
                <Icon name={icon} />
              </span>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
        <a className="button button-primary" href={vectorBase.demo} target="_blank" rel="noopener">
          <Icon name="forward" />
          Open VectorBase
        </a>
      </div>
    </div>
  </Band>
);

export default VectorBaseShowcase;
