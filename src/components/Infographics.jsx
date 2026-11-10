import iconApps from "bootstrap-icons/icons/diagram-3.svg?raw";
import iconCheck from "bootstrap-icons/icons/check2-circle.svg?raw";
import iconCloud from "bootstrap-icons/icons/cloud-check.svg?raw";
import iconData from "bootstrap-icons/icons/database.svg?raw";
import iconPeople from "bootstrap-icons/icons/people.svg?raw";
import iconSpark from "bootstrap-icons/icons/stars.svg?raw";
import iconWeb from "bootstrap-icons/icons/window.svg?raw";

const icons = {
  apps: iconApps,
  check: iconCheck,
  cloud: iconCloud,
  data: iconData,
  people: iconPeople,
  spark: iconSpark,
  web: iconWeb,
};

const GraphicIcon = ({ name }) => (
  <span
    className="graphic-icon"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: icons[name] || icons.spark }}
  />
);

const connectionNodes = [
  ["web", "Your website", "Turn interest into enquiries"],
  ["people", "Your people", "Customers, members & staff"],
  ["data", "Your information", "Records, documents & reports"],
  ["spark", "Useful AI", "Search, summarise & assist"],
  ["apps", "Connected tools", "Share data between systems"],
  ["cloud", "Ongoing care", "Hosting, updates & support"],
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
          <h2>
            One organisation.
            <br />
            <em>Everything connected.</em>
          </h2>
        </div>
        <p>
          A website can be the starting point. Connected software, useful data
          and carefully applied AI can support what happens next.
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
  ai: [
    ["data", "Approved documents"],
    ["spark", "Source-based search"],
    ["people", "Human review"],
  ],
  automation: [
    ["web", "Capture information"],
    ["check", "Validate & organise"],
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
    ["check", "Capture the enquiry"],
  ],
  databases: [
    ["data", "Bring records together"],
    ["check", "Clean & reconcile"],
    ["apps", "Report & connect"],
  ],
  hosting: [
    ["cloud", "Deploy securely"],
    ["apps", "Monitor & update"],
    ["check", "Back up & restore"],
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
      <p className="graphic-caption">
        Illustrative steps; delivery is scoped for your project.
      </p>
    </div>
  );
};
