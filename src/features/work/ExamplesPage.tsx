import Disclosure from "../../shared/Disclosure.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { Button, CTA, PageHero, SectionTitle, toneAt } from "../../shared/SiteComponents.tsx";
import {
  airPollutionTracker,
  claireBet,
  exampleWebsites,
  supportPortal,
  swapiProject,
  vectorBase,
} from "./examples.ts";
import { AppLink } from "../../routing/Router.tsx";

const assistantAnswers = [
  [
    "What do the monthly plans include?",
    "Each monthly plan includes hosting, SSL, backups, support and a contact form. Plans start at £29 per month.",
    "/websites",
    "Website plans",
    "web",
  ],
  [
    "What do I get in the AI Readiness Review?",
    "For £295, you get a 90-minute session, a written list of opportunities and risks, and a one-page staff AI policy within three working days.",
    "/ai-consultancy#readiness",
    "Readiness Review",
    "review",
  ],
  [
    "Can you build a customer portal?",
    "Yes. We build portals that give customers a place to submit requests and staff a shared queue. Try the support request portal on this page.",
    "/applications",
    "Software",
    "webapp",
  ],
];

const softwareDemos = [
  { ...vectorBase, url: vectorBase.demo, action: "Open VectorBase" },
  {
    ...airPollutionTracker,
    url: airPollutionTracker.demo,
    action: "Open tracker",
  },
  { ...claireBet, url: claireBet.demo, action: "Open ClaireBet" },
  { ...supportPortal, url: supportPortal.demo, action: "Open portal" },
  { ...swapiProject, url: swapiProject.demo, action: "Open SWAPI" },
].map((demo) => ({ ...demo, badge: "Interactive demo" }));

// The address shown in a card's browser bar: the link without its scheme or
// trailing slash.
const addressOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

// One project: its screenshot in a browser window on a coloured stage, what it
// is and a link to try it. The window's bar is decoration, so it is hidden from
// screen readers; the screenshot keeps its description. The badge says whether
// the card is a working demo or a website we built.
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
        <img
          className="example-card-image"
          src={image}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
        />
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

const AssistantPreview = () => (
  <Disclosure
    className="panel assistant-preview"
    summaryClassName="panel-head"
    summary={
      <>
        <span className="icon-box">
          <Icon name="ai" />
        </span>
        <h3>Website assistant preview</h3>
      </>
    }
  >
    <p>
      See how an assistant on your website could answer visitor questions, with a link to the page
      behind every answer. These are example answers written for this page.
    </p>
    <div className="assistant-questions">
      {assistantAnswers.map(([question, answer, url, source, icon], index) => (
        <Disclosure
          className="feature-card tone assistant-card"
          data-tone={toneAt(index)}
          summaryClassName="assistant-card-head"
          key={question}
          summary={
            <h4>
              <span className="icon-box">
                <Icon name={icon} />
              </span>
              {question}
            </h4>
          }
        >
          <div className="assistant-answer">
            <p>{answer}</p>
            <p className="small">
              <strong>Source</strong> · <AppLink to={url}>{source}</AppLink>
            </p>
          </div>
        </Disclosure>
      ))}
    </div>
  </Disclosure>
);

const ExamplesPage = () => (
  <>
    <PageHero
      className="examples-hero"
      title="Our work"
      accent="& live demos"
      text="Try our software demonstrations and explore website examples, including a customer support portal, an interactive data app and a website assistant preview."
    />

    <section className="section" id="software-demos">
      <div className="container">
        <SectionTitle
          title="Software"
          accent="demos"
          text="Explore working demonstrations with sample data, so you can see how a portal or data tool feels before you commission one."
        />
        <div className="example-grid">
          {softwareDemos.map((demo) => (
            <ExampleCard key={demo.url} {...demo} />
          ))}
        </div>
        <AssistantPreview />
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
