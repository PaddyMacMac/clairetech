import { createContext, useContext } from "react";
import iconExternal from "bootstrap-icons/icons/box-arrow-up-right.svg?raw";
import iconAbout from "bootstrap-icons/icons/info-circle.svg?raw";
import icon_forward from "bootstrap-icons/icons/arrow-right.svg?raw";
import icon_packages from "bootstrap-icons/icons/tags.svg?raw";
import icon_ai from "bootstrap-icons/icons/robot.svg?raw";
import icon_automation from "bootstrap-icons/icons/gear-wide-connected.svg?raw";
import icon_webapp from "bootstrap-icons/icons/window-stack.svg?raw";
import icon_desktop from "bootstrap-icons/icons/pc-display.svg?raw";
import icon_wordpress from "bootstrap-icons/icons/wordpress.svg?raw";
import icon_consultancy from "bootstrap-icons/icons/chat-square-text.svg?raw";
import icon_maintenance from "bootstrap-icons/icons/tools.svg?raw";
import icon_documents from "bootstrap-icons/icons/file-earmark-text.svg?raw";
import icon_search from "bootstrap-icons/icons/search.svg?raw";
import icon_review from "bootstrap-icons/icons/person-check.svg?raw";
import icon_validate from "bootstrap-icons/icons/clipboard-check.svg?raw";
import icon_support from "bootstrap-icons/icons/headset.svg?raw";
import icon_backup from "bootstrap-icons/icons/arrow-counterclockwise.svg?raw";
import icon_report from "bootstrap-icons/icons/bar-chart-line.svg?raw";
import icon_trade from "bootstrap-icons/icons/tools.svg?raw";
import icon_charity from "bootstrap-icons/icons/heart.svg?raw";
import icon_members from "bootstrap-icons/icons/people.svg?raw";
import icon_plan from "bootstrap-icons/icons/clipboard-check.svg?raw";
import icon_launch from "bootstrap-icons/icons/rocket-takeoff.svg?raw";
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
import iconServices from "bootstrap-icons/icons/gear.svg?raw";
import iconShield from "bootstrap-icons/icons/shield-check.svg?raw";
import iconSpark from "bootstrap-icons/icons/stars.svg?raw";
import iconWeb from "bootstrap-icons/icons/window.svg?raw";
import iconWhatsApp from "bootstrap-icons/icons/whatsapp.svg?raw";
import { HOURLY_RATE, navigation } from "../data/siteContent.jsx";
import { AppLink, useRouter } from "../routing/Router.jsx";

export const PageSectionContext = createContext(null);

const icons = {
  external: iconExternal,
  about: iconAbout,
  forward: icon_forward,
  packages: icon_packages,
  ai: icon_ai,
  automation: icon_automation,
  webapp: icon_webapp,
  desktop: icon_desktop,
  wordpress: icon_wordpress,
  consultancy: icon_consultancy,
  maintenance: icon_maintenance,
  documents: icon_documents,
  search: icon_search,
  review: icon_review,
  validate: icon_validate,
  support: icon_support,
  backup: icon_backup,
  report: icon_report,
  trade: icon_trade,
  charity: icon_charity,
  members: icon_members,
  plan: icon_plan,
  launch: icon_launch,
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
  whatsapp: iconWhatsApp,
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
  icon,
}) => {
  const destination = href || to;
  const route = destination.split("#")[0];
  const actionIcon = icon || (destination.startsWith("mailto:") ? "mail" : destination.startsWith("tel:") ? "phone" : /^https?:/.test(destination) ? "external" : route === "/contact" ? "chat" : ["/websites", "/applications"].includes(route) ? "packages" : route === "/ai-consultancy" ? "ai" : "forward");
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
    <AppLink to={to === "/contact" ? "/contact#enquiry" : to} className={className}>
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

export const HeadingLines = ({ children, accent }) => (
  <>
    <span className="heading-line">{children}</span>
    {" "}
    {accent && <em className="heading-line">{accent}</em>}
  </>
);

export const SectionTitle = ({ label, title, accent, text }) => (
  <div className="section-heading section-heading-stacked">
    <div>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="section-title">
        <HeadingLines accent={accent}>{title}</HeadingLines>
      </h2>
    </div>
    {text && <p>{text}</p>}
  </div>
);

const otherPageIcons = {
  "/privacy": "shield",
  "/solutions": "flow",
};

export const HeroHeadingIntro = ({ icon, label, tagline }) => (
  <div className="hero-heading-intro">
    <div className="hero-heading-mark" aria-hidden="true">
      <span className="hero-mark-ring" />
      <Icon name={icon} />
      <span className="hero-mark-dot" />
    </div>
    <div className="hero-heading-meta">
      <Eyebrow>{label}</Eyebrow>
      <span className="hero-tagline">{tagline}</span>
    </div>
  </div>
);
const heroScenes = {
  "/": ["home", "Office professionals using a business website and reporting application"],
  "/ai-consultancy": ["services", "A developer demonstrating business software to a colleague"],
  "/websites": ["home", "Office professionals using a business website and reporting application"],
  "/applications": ["packages", "Business professionals comparing website and application options"],
  "/portfolio": ["portfolio", "Developers presenting application interfaces and completed software"],
  "/about": ["about", "A software team collaborating on development and testing"],
  "/faqs": ["faqs", "A consultant helping a client understand software options"],
  "/contact": ["contact", "A consultant discussing a business enquiry through a video call"],
  "/privacy": ["privacy", "Office professionals reviewing access to business documents"],
  "/solutions": ["solutions", "A team using connected business applications and reporting tools"],
};
export const HeroInfographic = () => { const {path} = useRouter(); const pageSectionRoute = useContext(PageSectionContext); const route = pageSectionRoute || path.split("#")[0]; const [scene,description] = heroScenes[route] || heroScenes["/"]; return <div className="hero-office-scene"><img src={`/assets/img/heroes/${scene}.webp`} alt={description} width="1200" height="900" decoding="async" fetchPriority="high" /></div>; };
export const PageHero = ({ label, tagline, title, accent, text }) => {
  const { path } = useRouter();
  const pageSectionRoute = useContext(PageSectionContext);
  const route = pageSectionRoute || path.split("#")[0];
  const [, navLabel, navIcon] = navigation.find(([url]) => url === route) || [];
  const Heading = pageSectionRoute ? "h2" : "h1";
  return (
    <section className="page-hero">
      <div className="container page-hero-layout">
        <div className="page-hero-copy">
          <HeroHeadingIntro
            icon={navIcon || otherPageIcons[route] || "compass"}
            label={navLabel || label}
            tagline={tagline}
          />
          <Heading className="hero-title">
            <HeadingLines accent={accent}>{title}</HeadingLines>
          </Heading>
          <p>{text}</p>
        </div>
        <HeroInfographic />
      </div>
    </section>
  );
};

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
      <Icon name="mail" />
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
      <Icon name="ai" />
      <div>
        <small>03 / ASSIST</small>
        <b>Prepare a useful first draft</b>
      </div>
      <span className="node-status">AI</span>
    </div>
    <div className="connector" />
    <div className="workflow-row">
      <Icon name="review" />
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

export const CTA = ({ children }) => (
  <section className="cta section">
    <div className="container">
      <div>
        <Eyebrow>READY WHEN YOU ARE</Eyebrow>
        <h2 className="section-title">
          <HeadingLines accent="Leave with a clear next step.">Tell us what you want to build.</HeadingLines>
        </h2>
        <p>
          Send a short enquiry, or book AI consultancy at {HOURLY_RATE} an hour and
          start building with us straight away.
        </p>
        <div className="cta-actions">
          <Button>Discuss your project</Button>
          <Button to="/ai-consultancy" light>
            AI consultancy · {HOURLY_RATE}/hr
          </Button>
        </div>
      </div>
      {children}
    </div>
  </section>
);
