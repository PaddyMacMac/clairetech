import Disclosure from "../components/Disclosure.jsx";
import { Icon } from "../components/Icon.jsx";
import { Button, CTA, PageHero, SectionTitle, toneAt } from "../components/SiteComponents.jsx";
import {
  airPollutionTracker,
  exampleWebsites,
  supportPortal,
  swapiProject,
  youBet,
} from "../data/examples.jsx";
import { AppLink } from "../routing/Router.jsx";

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
  {
    ...airPollutionTracker,
    url: airPollutionTracker.demo,
    action: "Open the air pollution tracker",
  },
  { ...youBet, url: youBet.demo, action: "Open YouBet" },
  { ...supportPortal, url: supportPortal.demo, action: "Open the portal demo" },
  { ...swapiProject, url: swapiProject.demo, action: "Open SWAPI Explorer" },
];

const ExampleCard = ({
  id,
  title,
  url,
  description,
  image,
  imageAlt = `Screenshot of ${title}`,
  imageWidth = 1280,
  imageHeight = 720,
  action,
  steps,
}) => {
  const preview = (
    <img
      className="example-card-image"
      src={image}
      alt={imageAlt}
      width={imageWidth}
      height={imageHeight}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <Disclosure
      id={id}
      className="card example-card"
      summaryClassName="example-card-head"
      summary={
        <>
          {steps && preview}
          <h3>{title}</h3>
        </>
      }
    >
      {!steps && preview}
      <div className="example-card-body">
        <p>{description}</p>
        {steps && (
          <ol className="example-walkthrough" aria-label="What to try in the demo">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        <div className="card-action">
          <Button href={url}>{action ?? `Visit ${title}`}</Button>
        </div>
      </div>
    </Disclosure>
  );
};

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
      title="Our work"
      accent="and live demos"
      text="Try our software demonstrations and explore website examples, including a customer support portal, an interactive data app and a website assistant preview."
    />

    <section className="section" id="software-demos">
      <div className="container">
        <SectionTitle
          title="Software"
          accent="demos"
          text="Explore working demonstrations with sample data, so you can see how a portal or data tool feels before you commission one."
        />
        <div className="example-grid software-demo-grid" data-columns="4">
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
        <div className="example-grid" data-columns="4">
          {exampleWebsites.map((site) => (
            <ExampleCard key={site.url} {...site} />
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
