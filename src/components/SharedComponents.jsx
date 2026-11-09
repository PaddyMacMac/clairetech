import { AppLink } from "../routing/Router.jsx";
import { ArrowRightIcon, MessageIcon } from "./Icons.jsx";
import { faqItems } from "../data/siteContent.jsx";

export const Button = ({
  to,
  onClick,
  icon: Icon = ArrowRightIcon,
  iconLeft = false,
  variant = "green",
  type = "button",
  children,
  ...buttonProps
}) => {
  const content = (
    <>
      {iconLeft && <Icon className="ic" aria-hidden="true" />}
      <span>{children}</span>
      {!iconLeft && <Icon className="ic" aria-hidden="true" />}
    </>
  );
  const className = `btn btn-${variant}`;

  if (to) {
    return (
      <AppLink to={to} className={className} onClick={onClick}>
        {content}
      </AppLink>
    );
  }

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      {...buttonProps}
    >
      {content}
    </button>
  );
};

export const IconTile = ({ icon: Icon, size = 24 }) => (
  <span className="tile">
    <Icon size={size} aria-hidden="true" />
  </span>
);

export const Chip = ({ children }) => <span className="chip">{children}</span>;

export const PageBanner = ({ icon: Icon, title, lead }) => (
  <section className="banner">
    <div className="wrap rise">
      <div className="page-title">
        {Icon && <IconTile icon={Icon} size={26} />}
        <h1>{title}</h1>
      </div>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </section>
);

export const SectionHeading = ({ title, lead, id }) => (
  <div className="head">
    <h2 id={id}>{title}</h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);

export const BrandMark = ({ size = 42 }) => (
  <img
    src="/assets/img/favicon.svg"
    width={size}
    height={size}
    className="mark"
    alt=""
  />
);

export const BrandLogo = ({ variant = "light", showTagline = true }) => (
  <span className={`logo ${variant}`}>
    <BrandMark />
    <span className="wm">
      <span className="name">
        Claire<span className="t">Tech</span>
        <small>.uk</small>
      </span>
      {showTagline && (
        <span className="tag">Website &amp; software design</span>
      )}
    </span>
  </span>
);

export const FaqList = ({ limit } = {}) => {
  const visibleFaqItems = limit ? faqItems.slice(0, limit) : faqItems;

  return (
    <div className="faq">
      {visibleFaqItems.map(([question, answer], index) => (
        <details key={question} open={index === 0}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
};

export const ContactCallToAction = ({
  text = "Tell us what you’re building and we’ll reply with honest next steps.",
}) => (
  <section className="wrap">
    <div className="cta">
      <h2>Let’s talk about your project</h2>
      <p>{text}</p>
      <Button to="/contact" variant="light" icon={MessageIcon}>
        Start a conversation
      </Button>
    </div>
  </section>
);
