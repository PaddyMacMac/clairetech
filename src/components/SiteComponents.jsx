import pauseIcon from "bootstrap-icons/icons/pause.svg?raw";
import playIcon from "bootstrap-icons/icons/play.svg?raw";
import calendarIcon from "bootstrap-icons/icons/calendar3.svg?raw";
import archiveIcon from "bootstrap-icons/icons/file-earmark-zip.svg?raw";
import keyIcon from "bootstrap-icons/icons/key.svg?raw";
import iconExternal from "bootstrap-icons/icons/box-arrow-up-right.svg?raw";
import iconAbout from "bootstrap-icons/icons/info-circle.svg?raw";
import iconForward from "bootstrap-icons/icons/arrow-right.svg?raw";
import iconPackages from "bootstrap-icons/icons/tags.svg?raw";
import iconAi from "bootstrap-icons/icons/robot.svg?raw";
import iconVideoCall from "bootstrap-icons/icons/person-video3.svg?raw";
import iconDownload from "bootstrap-icons/icons/download.svg?raw";
import iconCalculator from "bootstrap-icons/icons/calculator.svg?raw";
import iconAutomation from "bootstrap-icons/icons/gear-wide-connected.svg?raw";
import iconWebapp from "bootstrap-icons/icons/window-stack.svg?raw";
import iconDesktop from "bootstrap-icons/icons/pc-display.svg?raw";
import iconWordpress from "bootstrap-icons/icons/wordpress.svg?raw";
import iconConsultancy from "bootstrap-icons/icons/chat-square-text.svg?raw";
import iconDocuments from "bootstrap-icons/icons/file-earmark-text.svg?raw";
import iconSearch from "bootstrap-icons/icons/search.svg?raw";
import iconReview from "bootstrap-icons/icons/person-check.svg?raw";
import iconValidate from "bootstrap-icons/icons/clipboard-check.svg?raw";
import iconSupport from "bootstrap-icons/icons/headset.svg?raw";
import iconBackup from "bootstrap-icons/icons/arrow-counterclockwise.svg?raw";
import iconReport from "bootstrap-icons/icons/bar-chart-line.svg?raw";
import iconTrade from "bootstrap-icons/icons/tools.svg?raw";
import iconCharity from "bootstrap-icons/icons/heart.svg?raw";
import iconLaunch from "bootstrap-icons/icons/rocket-takeoff.svg?raw";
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
import iconSpringBoot from "./spring-boot.svg?raw";
import iconFrontendDevices from "./frontend-devices.svg?raw";
import { navigation } from "../data/siteContent.jsx";
import { AppLink, usePageScope, useRouter } from "../routing/Router.jsx";

const icons = {
  pause: pauseIcon,
  play: playIcon,
  calendar: calendarIcon,
  archive: archiveIcon,
  key: keyIcon,
  external: iconExternal,
  about: iconAbout,
  forward: iconForward,
  packages: iconPackages,
  ai: iconAi,
  videoCall: iconVideoCall,
  download: iconDownload,
  calculator: iconCalculator,
  springBoot: iconSpringBoot,
  frontendDevices: iconFrontendDevices,
  automation: iconAutomation,
  webapp: iconWebapp,
  desktop: iconDesktop,
  wordpress: iconWordpress,
  consultancy: iconConsultancy,
  maintenance: iconTrade,
  documents: iconDocuments,
  search: iconSearch,
  review: iconReview,
  validate: iconValidate,
  support: iconSupport,
  backup: iconBackup,
  report: iconReport,
  trade: iconTrade,
  charity: iconCharity,
  members: iconPeople,
  plan: iconValidate,
  launch: iconLaunch,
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

export const Button = ({ to = "/contact", href, children = "Let’s talk", icon }) => {
  const destination = href || to;
  const route = destination.split("#")[0];
  const actionIcon = icon || getButtonActionIcon(destination, route);
  const className = "btn button site-button";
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

const getButtonActionIcon = (destination, route) => {
  if (destination.startsWith("mailto:")) return "mail";
  if (destination.startsWith("tel:")) return "phone";
  if (/^https?:/.test(destination)) return "external";
  if (route === "/contact") return "chat";
  if (route === "/") return "home";
  if (route === "/websites") return "packages";
  if (route === "/applications") return "webapp";
  if (route === "/examples") return "briefcase";
  if (route === "/ai-consultancy-cost") return "calculator";
  if (route === "/ai-consultancy") return "ai";
  return "forward";
};

export const Eyebrow = ({ children }) => (
  <p className="eyebrow">
    <span />
    {children}
  </p>
);

export const HeadingLines = ({ children, accent }) => (
  <span
    className={accent ? "heading-lines heading-lines-paired" : "heading-lines"}
    style={{ "--heading-measure": Math.max(String(children).length, accent?.length ?? 0) }}
  >
    <span className="heading-line">{children}</span>{" "}
    {accent && <span className="heading-line heading-line-accent">{accent}</span>}
  </span>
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

const pageScenes = {
  "/ai-consultancy": "services",
  "/websites": "home",
  "/applications": "packages",
  "/contact": "contact",
  "/examples": "portfolio",
  "/about": "about",
  "/faqs": "faqs",
  "/privacy": "privacy",
};

const otherHeroPages = {
  "/contact": ["Contact", "mail"],
  "/ai-consultancy-cost": ["AI consultancy cost guide", "calculator"],
  "/privacy": ["Privacy", "shield"],
};

export const HeroHeadingIntro = ({ icon, label }) => (
  <div className="hero-heading-intro">
    <div className="hero-heading-mark" aria-hidden="true">
      <span className="hero-mark-ring" />
      <Icon name={icon} />
      <span className="hero-mark-dot" />
    </div>
    <Eyebrow>{label}</Eyebrow>
  </div>
);

export const HeroOfficeScene = ({ scene, showOnMobile = false }) => (
  <div
    className={`hero-office-scene ${showOnMobile ? "hero-office-scene-top" : "d-none d-lg-block"}`}
    aria-hidden="true"
  >
    <img src={`/assets/img/heroes/${scene}.webp`} alt="" width="1200" height="900" />
  </div>
);

export const PageHero = ({ label, title, accent, text, children, className = "" }) => {
  const { path } = useRouter();
  const scopedPath = usePageScope();
  const pagePath = scopedPath ?? path.split("#")[0];
  const Heading = scopedPath ? "h2" : "h1";
  const scene = pageScenes[pagePath];
  const [pageLabel, pageIcon] = navigation.find(([url]) => url === pagePath)?.slice(1) ??
    otherHeroPages[pagePath] ?? ["Page not found", "compass"];

  return (
    <section className={["page-hero", className].filter(Boolean).join(" ")}>
      <div className={`container ${scene ? "page-hero-layout" : ""}`}>
        <div className="page-hero-copy">
          <HeroHeadingIntro icon={pageIcon} label={label ?? pageLabel} />
          <Heading className="hero-title">
            <HeadingLines accent={accent}>{title}</HeadingLines>
          </Heading>
          <p>{text}</p>
          {children && <div className="page-intro-actions">{children}</div>}
        </div>
        {scene && (
          <HeroOfficeScene
            scene={scene}
            showOnMobile={scene === "packages" || scene === "contact"}
          />
        )}
      </div>
    </section>
  );
};

export const CTA = () => (
  <section className="section client-cta">
    <div className="container">
      <div className="client-cta-panel">
        <div>
          <h2 className="section-title">What would you like to improve?</h2>
          <p>
            In a free 30-minute call, we’ll talk through what’s taking your time and what a
            practical first step would cost.
          </p>
        </div>
        <Button to="/contact#intro">Book a free 30-minute call</Button>
      </div>
    </div>
  </section>
);
