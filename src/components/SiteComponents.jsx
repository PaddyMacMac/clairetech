import iconArrow from "bootstrap-icons/icons/arrow-up-right.svg?raw";
import iconBriefcase from "bootstrap-icons/icons/briefcase.svg?raw";
import iconChat from "bootstrap-icons/icons/chat-dots.svg?raw";
import iconCheck from "bootstrap-icons/icons/check2.svg?raw";
import iconClose from "bootstrap-icons/icons/x-lg.svg?raw";
import iconCloud from "bootstrap-icons/icons/cloud-check.svg?raw";
import iconCode from "bootstrap-icons/icons/code-slash.svg?raw";
import iconCompass from "bootstrap-icons/icons/compass.svg?raw";
import iconData from "bootstrap-icons/icons/database.svg?raw";
import iconFlow from "bootstrap-icons/icons/diagram-3.svg?raw";
import iconHelp from "bootstrap-icons/icons/question-circle.svg?raw";
import iconHome from "bootstrap-icons/icons/house-door.svg?raw";
import iconMail from "bootstrap-icons/icons/envelope.svg?raw";
import iconMenu from "bootstrap-icons/icons/list.svg?raw";
import iconPeople from "bootstrap-icons/icons/people.svg?raw";
import iconPin from "bootstrap-icons/icons/geo-alt.svg?raw";
import iconPhone from "bootstrap-icons/icons/telephone.svg?raw";
import iconSend from "bootstrap-icons/icons/send.svg?raw";
import iconServices from "bootstrap-icons/icons/grid.svg?raw";
import iconShield from "bootstrap-icons/icons/shield-check.svg?raw";
import iconSpark from "bootstrap-icons/icons/stars.svg?raw";
import iconWeb from "bootstrap-icons/icons/window.svg?raw";
import { AppLink } from "../routing/Router.jsx";

const icons = {
  arrow: iconArrow,
  briefcase: iconBriefcase,
  chat: iconChat,
  check: iconCheck,
  close: iconClose,
  cloud: iconCloud,
  code: iconCode,
  compass: iconCompass,
  data: iconData,
  flow: iconFlow,
  help: iconHelp,
  home: iconHome,
  mail: iconMail,
  menu: iconMenu,
  people: iconPeople,
  pin: iconPin,
  phone: iconPhone,
  send: iconSend,
  services: iconServices,
  shield: iconShield,
  spark: iconSpark,
  web: iconWeb,
};

export const Icon = ({ name = "spark", className = "" }) => (
  <span
    className={`icon ${className}`}
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: icons[name] || icons.spark }}
  />
);

export const Button = ({
  to = "/contact",
  href,
  children = "Let’s talk",
  light = false,
}) => {
  const destination = href || to;
  const actionIcon = destination.split("#")[0] === "/contact" ? "chat" : "arrow";
  const className = `btn button ${light ? "btn-outline-light button-outline" : "btn-primary"}`;
  const content = (
    <>
      {children}
      <Icon name={actionIcon} />
    </>
  );

  if (href) {
    const external = href.startsWith("https://");

    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <AppLink to={to} className={className}>
      {content}
    </AppLink>
  );
};

export const Eyebrow = ({ children }) => (
  <p className="eyebrow">
    <span />
    {children}
  </p>
);

export const SectionTitle = ({ label, title, text }) => (
  <div className="section-heading">
    <div>
      <Eyebrow>{label}</Eyebrow>
      <h2>{title}</h2>
    </div>
    {text && <p>{text}</p>}
  </div>
);

export const PageHero = ({ label, title, text }) => (
  <section className="page-hero">
    <div className="container">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  </section>
);

export const Workflow = () => (
  <div
    className="workflow"
    role="img"
    aria-label="Illustrative workflow: enquiry received, details checked, AI assisted draft, human approval, update sent"
  >
    <div className="diagram-header">
      <span>
        <span className="status-dot" /> CONNECTED WORKFLOW
      </span>
      <span>ILLUSTRATION</span>
    </div>
    <div className="workflow-row">
      <Icon name="web" />
      <div>
        <small>01 / CAPTURE</small>
        <b>A new enquiry arrives</b>
      </div>
      <span className="node-status">Received</span>
    </div>
    <div className="connector" />
    <div className="workflow-row">
      <Icon name="flow" />
      <div>
        <small>02 / CONNECT</small>
        <b>Check &amp; organise the details</b>
      </div>
      <Icon name="check" />
    </div>
    <div className="connector" />
    <div className="workflow-row highlighted">
      <Icon name="spark" />
      <div>
        <small>03 / ASSIST</small>
        <b>Prepare a useful first draft</b>
      </div>
      <span className="node-status">AI</span>
    </div>
    <div className="connector" />
    <div className="workflow-row">
      <Icon name="shield" />
      <div>
        <small>04 / APPROVE</small>
        <b>A person reviews. Then send.</b>
      </div>
      <Icon name="check" />
    </div>
    <div className="diagram-footer">
      <span>YOUR TOOLS. CONNECTED.</span>
      <span>HUMAN CONTROL, BUILT IN.</span>
    </div>
  </div>
);

export const CTA = () => (
  <section className="cta section">
    <div className="container">
      <div>
        <Eyebrow>WHAT WOULD MAKE WORK EASIER?</Eyebrow>
        <h2>
          Start with a conversation.
          <br />
          <em>Leave with a direction.</em>
        </h2>
        <p>
          Tell ClaireTech what you want to improve. Get a practical next step
          for your website, software, data or AI project.
        </p>
      </div>
      <Button>Discuss your project</Button>
    </div>
  </section>
);
