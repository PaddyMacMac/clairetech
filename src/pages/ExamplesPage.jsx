import { useState } from "react";
import { portfolioProjects, portfolioWebsites, swapiProject } from "../data/portfolioProjects.jsx";
import { Button, Icon, PageHero } from "../components/SiteComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";

const answers = [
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
    "Yes. ClaireTech builds portals that give customers a place to submit requests and staff a shared queue. Try the support request portal on this page.",
    "/applications",
    "Applications",
    "webapp",
  ],
];

const AssistantPreview = () => {
  const [selected, setSelected] = useState(null);
  return (
    <ResponsiveDetails className="assistant-preview card card-disclosure">
      <summary>
        <h2>Try a website assistant</h2>
      </summary>
      <p>
        Choose one of three common questions. You’ll see a prepared example of how a website
        assistant could answer a visitor, plus a link to the page that supports the answer.
      </p>
      <div className="assistant-questions d-grid">
        {answers.map(([question, , , , icon], index) => (
          <button
            className="btn site-button"
            key={question}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <Icon name={icon} /> {question}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {selected !== null && (
          <div className="assistant-answer">
            <h3>Example answer</h3>
            <p>{answers[selected][1]}</p>
            <p className="small mb-0">
              <strong>Source</strong> ·{" "}
              <AppLink to={answers[selected][2]}>{answers[selected][3]}</AppLink>
            </p>
          </div>
        )}
      </div>
    </ResponsiveDetails>
  );
};

const [supportPortal] = portfolioProjects;

const appExamples = [
  {
    ...supportPortal,
    url: supportPortal.demo,
    description:
      "Try the client view to raise a request and track its status, then switch to the engineer view to see the shared queue and reply deadlines.",
    action: "Open the portal demo",
  },
  {
    ...swapiProject,
    url: swapiProject.demo,
    action: "Open SWAPI Explorer",
  },
];

const PortfolioGroup = ({ title, icon, examples, children }) => (
  <ResponsiveDetails className="client-details">
    <summary className="site-button w-100">
      <Icon name={icon} /> {title}
    </summary>
    <div className="portfolio-card-grid">
      {examples.map(({ title, url, description, image, action }) => (
        <ResponsiveDetails className="card project portfolio-card card-disclosure" key={url}>
          <summary className="portfolio-card-heading">
            <h3>{title}</h3>
          </summary>
          <img
            className="portfolio-card-image"
            src={image}
            alt={`Screenshot of ${title}`}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
          <div className="project-body">
            <p>{description}</p>
            <div className="portfolio-card-action mt-auto pt-2">
              <Button href={url}>{action ?? `Visit ${title}`}</Button>
            </div>
          </div>
        </ResponsiveDetails>
      ))}
    </div>
    {children}
  </ResponsiveDetails>
);

const ExamplesPage = () => (
  <>
    <PageHero
      label="Selected samples"
      title="Sample websites"
      accent="and software demos"
      text="Browse a selection of sample websites and software demos. Try a support portal, SWAPI Explorer or a website assistant."
    />
    <section className="section" aria-labelledby="examples-list">
      <div className="container">
        <h2 className="section-title" id="examples-list">
          Apps and websites
        </h2>
        <PortfolioGroup title="Apps and demos" icon="webapp" examples={appExamples}>
          <div className="mt-4">
            <AssistantPreview />
          </div>
        </PortfolioGroup>
        <PortfolioGroup title="Websites" icon="web" examples={portfolioWebsites} />
      </div>
    </section>
  </>
);

export default ExamplesPage;
