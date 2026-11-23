import { exampleProjects, exampleWebsites, swapiProject } from "../data/examples.jsx";
import { Button, CTA, Icon, PageHero } from "../components/SiteComponents.jsx";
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
    "Yes. We build portals that give customers a place to submit requests and staff a shared queue. Try the support request portal on this page.",
    "/applications",
    "Applications",
    "webapp",
  ],
];

const AssistantPreview = () => (
  <ResponsiveDetails className="assistant-preview card card-disclosure">
    <summary className="site-button">
      <Icon name="ai" /> Try a website assistant
    </summary>
    <p>
      See how an assistant on your own website could answer visitor questions, with a link to the
      page behind every answer.
    </p>
    <div className="assistant-questions package-grid package-grid-3">
      {answers.map(([question, answer, url, source, icon]) => (
        <ResponsiveDetails
          className="card package card-disclosure assistant-question-card"
          key={question}
        >
          <summary className="package-header">
            <h3 className="package-heading">
              <span className="icon-box">
                <Icon name={icon} />
              </span>
              {question}
            </h3>
          </summary>
          <div className="assistant-answer">
            <h4>Example answer</h4>
            <p>{answer}</p>
            <p className="small mb-0">
              <strong>Source</strong> · <AppLink to={url}>{source}</AppLink>
            </p>
          </div>
        </ResponsiveDetails>
      ))}
    </div>
  </ResponsiveDetails>
);

const [supportPortal] = exampleProjects;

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

const ExampleGroup = ({ title, icon, examples }) => (
  <ResponsiveDetails className="client-details">
    <summary className="site-button">
      <Icon name={icon} /> {title}
    </summary>
    <div className="example-card-grid">
      {examples.map(({ title, url, description, image, action }) => (
        <ResponsiveDetails className="card project example-card card-disclosure" key={url}>
          <summary className="example-card-heading">
            <h3>{title}</h3>
          </summary>
          <img
            className="example-card-image"
            src={image}
            alt={`Screenshot of ${title}`}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
          <div className="project-body">
            <p>{description}</p>
            <div className="example-card-action mt-auto pt-2">
              <Button href={url}>{action ?? `Visit ${title}`}</Button>
            </div>
          </div>
        </ResponsiveDetails>
      ))}
    </div>
  </ResponsiveDetails>
);

const ExamplesPage = () => (
  <>
    <PageHero
      title="Sample websites"
      accent="and software demos"
      text="See the kind of work we do. Try a customer support portal, explore an interactive data app or ask a sample website assistant a question."
    />
    <section className="section" aria-labelledby="examples-list">
      <div className="container">
        <h2 className="section-title" id="examples-list">
          Apps and websites
        </h2>
        <ExampleGroup title="Apps and demos" icon="webapp" examples={appExamples} />
        <AssistantPreview />
        <ExampleGroup title="Websites" icon="web" examples={exampleWebsites} />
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
