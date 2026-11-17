import { HeadingLines, Icon } from "./SiteComponents.jsx";
const GraphicIcon = ({ name }) => (
  <Icon name={name === "apps" ? "flow" : name} className="graphic-icon" />
);

const connectionNodes = [
  ["web", "Your website", "Turn interest into enquiries"],
  ["people", "Your people", "Customers, members & staff"],
  ["data", "Your information", "Records, documents & reports"],
  ["ai", "Useful AI", "Search, summarise & assist"],
  ["apps", "Connected tools", "Share data between systems"],
  ["support", "Ongoing care", "Hosting, updates & support"],
];

export const ConnectionMap = () => (
  <section className="section connection-section">
    <div className="container">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span />
            THE BIGGER PICTURE
          </p>
          <h2 className="section-title">
            <HeadingLines accent="Everything connected.">One organisation.</HeadingLines>
          </h2>
        </div>
        <p>
          A website can be the starting point. Connected software, useful data and carefully applied
          AI can support what happens next.
        </p>
      </div>
      <div className="connection-board">
        <div className="connection-hub">
          <GraphicIcon name="apps" />
          <div>
            <span>DESIGNED AROUND YOU</span>
            <h3>Your organisation</h3>
          </div>
          <p>One clear digital direction.</p>
        </div>
        <div className="connection-nodes">
          {connectionNodes.map(([icon, title, text], index) => (
            <div className="connection-node" key={title}>
              <span className="node-index">0{index + 1}</span>
              <GraphicIcon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="graphic-caption">
          Illustrative service map. Choose the parts that address your needs.
        </p>
      </div>
    </div>
  </section>
);

const serviceFlows = {
  "ai-consultancy": [
    ["consultancy", "Review requirements"],
    ["search", "Assess feasibility"],
    ["plan", "Plan implementation"],
  ],
  ai: [
    ["documents", "Approved documents"],
    ["search", "Source-based search"],
    ["review", "Human review"],
  ],
  automation: [
    ["documents", "Capture information"],
    ["validate", "Validate & organise"],
    ["apps", "Update your tools"],
  ],
  software: [
    ["people", "Agree the workflow"],
    ["apps", "Build & integrate"],
    ["cloud", "Launch & support"],
  ],
  websites: [
    ["web", "Explain your offer"],
    ["people", "Guide the visitor"],
    ["mail", "Capture the enquiry"],
  ],
  databases: [
    ["data", "Bring records together"],
    ["check", "Clean & reconcile"],
    ["apps", "Report & connect"],
  ],
  hosting: [
    ["cloud", "Deploy securely"],
    ["maintenance", "Monitor & update"],
    ["backup", "Back up & restore"],
  ],
};

export const ServiceFlow = ({ kind }) => {
  const stages = serviceFlows[kind] || serviceFlows.ai;

  return (
    <div className="service-flow">
      <p className="flow-label">A TYPICAL WORKFLOW</p>
      <div className="flow-stages">
        {stages.map(([icon, label], index) => (
          <div className="flow-stage" key={label}>
            <span className="flow-stage-number">0{index + 1}</span>
            <GraphicIcon name={icon} />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p className="graphic-caption">Illustrative steps; delivery is scoped for your project.</p>
    </div>
  );
};
