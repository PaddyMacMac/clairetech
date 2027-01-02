export type Heading = Readonly<{
  title: React.ReactNode;
  accent?: React.ReactNode;
  text?: React.ReactNode;
}>;
import { navigation } from "./siteContent.ts";
import { AppLink, pathWithoutHash, useRouter } from "../routing/Router.tsx";
import { Icon } from "./Icon.tsx";

// Soft card colours, applied by position so every card group looks alike.
const tones = ["blue", "violet", "amber", "green", "pink", "orange"];
export const toneAt = (index: number) => tones[index % tones.length];

const routeIcons: Readonly<Record<string, string | undefined>> = {
  "/contact": "chat",
  "/": "home",
  "/websites": "packages",
  "/applications": "webapp",
  "/examples": "briefcase",
  "/ai-consultancy-cost": "calculator",
  "/ai-consultancy": "ai",
};

const getButtonIcon = (destination: string) => {
  if (destination.startsWith("mailto:")) return "mail";
  if (destination.startsWith("tel:")) return "phone";
  if (/^https?:/.test(destination)) return "external";
  return routeIcons[pathWithoutHash(destination)] ?? "forward";
};

// A link styled as a button. "primary" is the glossy gradient style for the one
// main action in a section; the default outlined style is for everything else.
export const Button = ({
  to = "/contact",
  href,
  children = "Let’s talk",
  icon,
  variant,
}: React.PropsWithChildren<{ to?: string; href?: string; icon?: string; variant?: "primary" }>) => {
  const className = variant === "primary" ? "button button-primary" : "button";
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

export const Eyebrow = ({ children }: React.PropsWithChildren) => (
  <p className="eyebrow">
    <span />
    {children}
  </p>
);

// A headline in two parts: the main line, then an accent line in the brand colour.
export const HeadingLines = ({
  children,
  accent,
  stacked = false,
}: React.PropsWithChildren<{ accent?: React.ReactNode; stacked?: boolean }>) => (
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

export const SectionTitle = ({ title, accent, text }: Heading) => (
  <div className="section-heading">
    <h2 className="section-title">
      <HeadingLines accent={accent}>{title}</HeadingLines>
    </h2>
    {text && <p>{text}</p>}
  </div>
);

const pageScenes: Readonly<Record<string, string | undefined>> = {
  "/applications": "packages",
  "/websites": "home",
  "/contact": "contact",
  "/examples": "examples",
  "/about": "about",
  "/faqs": "faqs",
  "/privacy": "privacy",
  "/manchester": "areas-coverage",
};

const otherHeroIcons: Readonly<Record<string, string | undefined>> = {
  "/manchester": "location",
  "/contact": "mail",
  "/ai-consultancy-cost": "calculator",
  "/privacy": "shield",
};

export const HeroHeadingIntro = ({ icon, children }: React.PropsWithChildren<{ icon: string }>) => (
  <div className="hero-heading-intro">
    <div className="hero-heading-mark" aria-hidden="true">
      <Icon name={icon} />
    </div>
    {children}
  </div>
);

// Decorative illustration beside or below the headline.
export const HeroScene = ({ scene, image }: { scene?: string; image?: string }) => (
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

// The page heading and its image.
export const PageHero = ({
  title,
  accent,
  text,
  image,
  icon: heroIcon,
  className,
}: Heading & { image?: string; icon?: string; className?: string }) => {
  const { path } = useRouter();
  const pagePath = pathWithoutHash(path);
  const scene = pageScenes[pagePath];
  const hasScene = Boolean(scene || image);
  const icon =
    heroIcon ??
    navigation.find(([url]) => url === pagePath)?.[2] ??
    otherHeroIcons[pagePath] ??
    "compass";

  return (
    <section
      className={`page-hero${hasScene ? " page-hero-with-scene" : ""}${className ? ` ${className}` : ""}`}
    >
      <div className={hasScene ? "container page-hero-layout" : "container"}>
        <div className="page-hero-copy">
          <HeroHeadingIntro icon={icon}>
            <h1 className="hero-title">
              <HeadingLines accent={accent}>{title}</HeadingLines>
            </h1>
          </HeroHeadingIntro>
          {text && <p>{text}</p>}
        </div>
        {hasScene && <HeroScene scene={scene} image={image} />}
      </div>
    </section>
  );
};

// The closing call to action on every page: one question, one sentence and one main action.
export const CTA = ({
  title = "Ready to see what is possible?",
  text = "In a free 30-minute call, we’ll listen to what is taking your time, explain your options in plain English and suggest a practical first step, with a price.",
  action = "Book a free 30-minute call",
  to = "/contact#intro",
  icon = "videoCall",
}) => (
  <section className="section">
    <div className="container">
      <div className="cta-panel">
        <div>
          <h2 className="section-title">{title}</h2>
          <p>{text}</p>
        </div>
        <Button to={to} icon={icon}>
          {action}
        </Button>
      </div>
    </div>
  </section>
);
