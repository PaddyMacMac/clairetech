import CloudField from "../components/CloudField.jsx";
import { IntroSections, services } from "../components/PageSections.jsx";
import {
  Button,
  Eyebrow,
  Icon,
  SectionTitle,
  Workflow,
} from "../components/SiteComponents.jsx";

const promises = [
  ["flow", "Connect what you have", "Make existing tools work together."],
  ["spark", "Improve what slows you down", "Use AI where it adds practical value."],
  ["cloud", "Keep moving after launch", "Hosting, support and a clear handover."],
];

const HomePage = () => (
  <>
    <section className="hero">
      <CloudField>
        {(control) => (
          <div className="container hero-content">
            <div className="hero-copy-panel">
              <Eyebrow>WEBSITES · SOFTWARE · AUTOMATION · AI</Eyebrow>
              <h1>
                Simple solutions.
                <br />
                <em>Built around you.</em>
              </h1>
              <p className="hero-copy">
                Professional websites, custom software and practical
                automation. Attract more enquiries, reduce repetitive admin
                and connect your business systems with one approachable team.
              </p>
              <div className="actions">
                <Button>Let’s talk about your project</Button>
                <Button to="/services#packages" light>
                  Explore services &amp; packages
                </Button>
              </div>
              <div className="hero-location">
                <Icon name="pin" />
                Greater Manchester. Connected to the North.
              </div>
            </div>
            <div className="hero-motion-slot">{control}</div>
          </div>
        )}
      </CloudField>
    </section>

    <section className="intro section" id="opportunity">
      <div className="container">
        <SectionTitle
          label="GOOD TECHNOLOGY. REAL PROGRESS."
          title={
            <>
              Big ideas.
              <br />
              Practical next steps.
            </>
          }
          text="ClaireTech.uk helps small businesses, trades and community organisations turn website visitors into enquiries and reduce time spent on admin. From the first idea to hosting and maintenance, the service fits the job."
        />
        <div className="promise-row">
          {promises.map(([icon, title, description]) => (
            <div key={title}>
              <Icon name={icon} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section services-section">
      <div className="container">
        <SectionTitle
          label="WHAT CLAIRETECH CAN DO"
          title={<>The services you need. No jargon.</>}
          text="Start with a professional website or tell us what takes too much time. We explain the options and costs before you commit."
        />
        <div className="row g-4 service-grid">
          {services.map((service, index) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={service.id}
            >
              <article className="card service-card h-100">
                <div className="card-body">
                  <div className="card-top">
                    <span className="icon-box">
                      <Icon name={service.icon} />
                    </span>
                    <span className="number">0{index + 1}</span>
                  </div>
                  <div className="service-copy">
                    <small>{service.short}</small>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                  <Button to={`/services#${service.id}`} light>
                    Explore service
                  </Button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section ai-feature">
      <div className="container split">
        <div>
          <Eyebrow>AI WITH A PURPOSE</Eyebrow>
          <h2>
            Useful intelligence.
            <br />
            <em>Built into your day.</em>
          </h2>
          <p>
            AI should solve a recognisable problem. Start with the repetitive
            tasks, hard-to-find information and disconnected processes that
            hold work up.
          </p>
          <ul className="checklist">
            <li>
              <Icon name="check" />
              Search approved documents with source references
            </li>
            <li>
              <Icon name="check" />
              Draft responses and summaries for review
            </li>
            <li>
              <Icon name="check" />
              Connect AI tools to your existing systems
            </li>
          </ul>
          <p className="subtle">
            Clear permissions. Measured pilots. Human review where it matters.
          </p>
          <Button to="/services#ai">Find your starting point</Button>
        </div>
        <Workflow />
      </div>
    </section>

    <IntroSections />
  </>
);

export default HomePage;
