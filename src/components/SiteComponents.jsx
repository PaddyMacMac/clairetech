import { navigation } from "../data/siteContent.jsx";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { Icon } from "./Icon.jsx";

// Soft card colours, applied by position so every card group looks alike.
const tones = ["blue", "violet", "amber", "green", "pink", "orange"];
export const toneAt = (index) => tones[index % tones.length];

const routeIcons = {
  "/contact": "chat",
  "/": "home",
  "/websites": "packages",
  "/applications": "webapp",
  "/examples": "briefcase",
  "/ai-consultancy-cost": "calculator",
  "/ai-consultancy": "ai",
};

const getButtonIcon = (destination) => {
  if (destination.startsWith("mailto:")) return "mail";
  if (destination.startsWith("tel:")) return "phone";
  if (/^https?:/.test(destination)) return "external";
  return routeIcons[destination.split("#")[0]] ?? "forward";
};

export const Button = ({ to = "/contact", href, children = "Let’s talk", icon }) => {
  const destination = href || to;
  const content = (
    <>
      {children}
      <Icon name={icon || getButtonIcon(destination)} />
    </>
  );

  if (href) {
    const external = href.startsWith("https://");

    return (
      <a
        href={href}
        className="button"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <AppLink to={to === "/contact" ? "/contact#enquiry" : to} className="button">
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

// A headline in two parts: the main line, then an accent line in the brand colour.
export const HeadingLines = ({ children, accent, stacked = false }) => (
  <span className={stacked ? "heading-lines heading-lines-stacked" : "heading-lines"}>
    <span className="heading-line">{children}</span>
    {accent && (
      <>
        {" "}
        <span className="heading-line heading-line-accent">{accent}</span>
      </>
    )}
  </span>
);

export const SectionTitle = ({ title, accent, text }) => (
  <div className="section-heading">
    <h2 className="section-title">
      <HeadingLines accent={accent}>{title}</HeadingLines>
    </h2>
    {text && <p>{text}</p>}
  </div>
);

const pageScenes = {
  "/ai-consultancy": "services",
  "/applications": "packages",
  "/websites": "home",
  "/contact": "contact",
  "/examples": "examples",
  "/about": "about",
  "/faqs": "faqs",
  "/privacy": "privacy",
};

const otherHeroIcons = {
  "/contact": "mail",
  "/ai-consultancy-cost": "calculator",
  "/privacy": "shield",
};

export const HeroHeadingIntro = ({ icon, children }) => (
  <div className="hero-heading-intro">
    <div className="hero-heading-mark" aria-hidden="true">
      <Icon name={icon} />
    </div>
    {children}
  </div>
);

// Decorative illustration beside or below the headline.
export const HeroScene = ({ scene, image }) => (
  <div className="hero-scene" aria-hidden="true">
    <img
      src={image || `/assets/img/heroes/${scene}.webp`}
      alt=""
      width="1200"
      height="900"
      fetchPriority="high"
      decoding="async"
    />
  </div>
);

export const PageHero = ({ title, accent, text, image, icon: heroIcon, className }) => {
  const { path } = useRouter();
  const pagePath = path.split("#")[0];
  const scene = pageScenes[pagePath];
  const icon =
    heroIcon ??
    navigation.find(([url]) => url === pagePath)?.[2] ??
    otherHeroIcons[pagePath] ??
    "compass";

  return (
    <section className={className ? `page-hero ${className}` : "page-hero"}>
      <div className={scene || image ? "container page-hero-layout" : "container"}>
        <div className="page-hero-copy">
          <HeroHeadingIntro icon={icon}>
            <h1 className="hero-title">
              <HeadingLines accent={accent}>{title}</HeadingLines>
            </h1>
          </HeroHeadingIntro>
          {text && <p>{text}</p>}
        </div>
        {(scene || image) && <HeroScene scene={scene} image={image} />}
      </div>
    </section>
  );
};

export const CTA = ({
  title = "Ready to see what is possible?",
  text = "In a free 30-minute call, we’ll listen to what is taking your time, explain your options in plain English and suggest a practical first step, with a price.",
  action = "Book a free 30-minute call",
  to = "/contact#intro",
  icon = "videoCall",
  wrapCopy = false,
  compact = false,
}) => {
  const panelClass = compact ? "cta-panel-compact" : wrapCopy ? "cta-panel-wrap" : "";
  const button = (
    <Button to={to} icon={icon}>
      {action}
    </Button>
  );

  return (
    <section className="section">
      <div className="container">
        <div className={panelClass ? `cta-panel ${panelClass}` : "cta-panel"}>
          <div>
            <h2 className="section-title">{title}</h2>
            {wrapCopy && button}
            <p>{text}</p>
          </div>
          {!wrapCopy && button}
        </div>
      </div>
    </section>
  );
};
