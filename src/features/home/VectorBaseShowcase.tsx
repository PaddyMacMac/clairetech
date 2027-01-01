import VectorBaseGlobe from "./globe/VectorBaseGlobe.tsx";
import { Band } from "../../shared/CardGroups.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { vectorBase } from "../work/examples.ts";

const features = [
  [
    "web",
    "Search in everyday language",
    "Describe what you need and see the closest product matches.",
  ],
  ["chat", "AI assistant", "Ask a question and see the sample records behind the answer."],
  ["flow", "Related products", "Choose a product to find similar options."],
] as const;

const VectorBaseShowcase = () => (
  <Band
    id="ai-demo"
    alt
    title="Try AI-powered"
    accent="product search"
    text="Explore product search on a sample shop: describe what you need, ask the assistant or find related items. The demo uses sample data and runs in your browser without a live AI service."
  >
    <div className="vb-show">
      <a
        className="vb-globe"
        href={vectorBase.demo}
        target="_blank"
        rel="noopener"
        aria-label="Open the VectorBase sample product search"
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
          Try the VectorBase demo
        </a>
      </div>
    </div>
  </Band>
);

export default VectorBaseShowcase;
