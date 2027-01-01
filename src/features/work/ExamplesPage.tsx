import { Icon } from "../../shared/Icon.tsx";
import { Button, CTA, PageHero, SectionTitle } from "../../shared/SiteComponents.tsx";
import {
  airPollutionTracker,
  claireBet,
  exampleWebsites,
  supportPortal,
  swapiProject,
  vectorBase,
} from "./examples.ts";

const softwareDemos = [
  {
    ...airPollutionTracker,
    url: airPollutionTracker.demo,
    action: "Open tracker",
  },
  { ...claireBet, url: claireBet.demo, action: "Open ClaireBet" },
  { ...supportPortal, url: supportPortal.demo, action: "Open portal" },
  { ...vectorBase, url: vectorBase.demo, action: "Try product search" },
  { ...swapiProject, url: swapiProject.demo, action: "Open SWAPI" },
].map((demo) => ({ ...demo, badge: "Interactive demo" }));

const addressOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const ExampleCard = ({
  id,
  title,
  kind,
  badge,
  tone = "blue",
  url,
  description,
  image,
  imageAlt = `Screenshot of ${title}`,
  imageWidth = 1280,
  imageHeight = 720,
  action,
  steps,
}: Readonly<{
  id?: string;
  title: string;
  kind: string;
  badge: string;
  tone?: string;
  url: string;
  description: string;
  image: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  action?: string;
  steps?: readonly string[];
}>) => (
  <article id={id} className="card example-card" data-tone={tone}>
    <div className="example-stage">
      {badge && <span className="example-badge">{badge}</span>}
      <div className="browser-window">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="browser-address">
            <Icon name="lock" />
            <span>{addressOf(url)}</span>
          </span>
        </div>
        <a
          className="example-image-link"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title} in a new tab`}
        >
          <img
            className="example-card-image"
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
    </div>
    <div className="example-card-body">
      <p className="example-kind">{kind}</p>
      <h3>{title}</h3>
      <p className="example-description">{description}</p>
      {steps && (
        <div className="example-walkthrough-panel">
          <p className="example-walkthrough-label" aria-hidden="true">
            What to try
          </p>
          <ul className="example-walkthrough" aria-label="What to try in the demo">
            {steps.map((step) => (
              <li key={step}>
                <Icon name="checkCircle" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="card-action">
        <Button href={url}>{action ?? `Visit ${title}`}</Button>
      </div>
    </div>
  </article>
);

const ExamplesPage = () => (
  <>
    <PageHero
      className="examples-hero"
      title="Our work"
      accent="& live demos"
      text="Try five interactive software demos and browse website examples."
    />

    <section className="section" id="software-demos">
      <div className="container">
        <SectionTitle
          title="Software"
          accent="demos"
          text="Try a portal and data tools using sample data before you commission a project."
        />
        <div className="example-grid">
          {softwareDemos.map((demo) => (
            <ExampleCard key={demo.url} {...demo} />
          ))}
        </div>
      </div>
    </section>

    <section className="section band-alt" id="website-examples">
      <div className="container">
        <SectionTitle
          title="Website"
          accent="examples"
          text="Examples of business websites with clear services, booking or enquiry routes and mobile-friendly pages."
        />
        <div className="example-grid">
          {exampleWebsites.map((site) => (
            <ExampleCard key={site.url} badge="Website" {...site} />
          ))}
        </div>
      </div>
    </section>

    <CTA
      title="Want something similar?"
      text="Tell us what you need. We’ll recommend a sensible first step and agree scope and price in writing."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default ExamplesPage;
