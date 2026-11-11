import CloudField from "../components/CloudField.jsx";
import { IntroSections, services } from "../components/PageSections.jsx";
import {
  Button,
  HeroHeadingMark,
  Eyebrow,
  Icon,
  SectionTitle,
} from "../components/SiteComponents.jsx";

const promises = [
  ["flow", "Connect what you have", "Make existing tools work together."],
  ["ai", "Save time with AI", "Answers from your own documents, with sources."],
  ["support", "Keep moving after launch", "Hosting, support and a clear handover."],
];

const HomePage = () => (
  <>
    <section className="hero">
      <CloudField>
        {(control) => (
          <div className="container hero-content">
            <div className="hero-copy-panel">
              <div className="hero-heading-intro"><HeroHeadingMark /><Eyebrow>WEBSITE DESIGN · JAVA APPLICATIONS · AI</Eyebrow></div>
              <h1>
                <span className="hero-title-line">Software expertise.</span>
                <br />
                <em className="hero-title-tagline">Built around your business.</em>
              </h1>
              <p className="hero-copy">
                We design professional websites, build bespoke Java applications and develop practical AI solutions. Our AI consultancy helps you assess opportunities, define requirements and plan implementation with confidence.
              </p>
              <div className="actions">
                <Button>Discuss your project</Button>
                <Button to="/packages" light>
                  View packages &amp; prices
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
          text="We help businesses present their services clearly, connect their systems and put AI to practical use. From initial discovery to deployment and support, we focus on agreed requirements and measurable outcomes."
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
          text="Website design, bespoke Java applications, AI development and AI consultancy, supported by integration and ongoing maintenance. We agree the scope and costs before development begins."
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
      <div className="container home-ai-copy">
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
            hold work up. Our £750 AI Pilot puts a working assistant on your
            own documents in about two weeks.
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
            Clear permissions. Private hosting options. Human review where it matters.
          </p>
          <Button to="/packages">See the AI Pilot</Button>
        </div>
      </div>
    </section>

    <IntroSections />
  </>
);

export default HomePage;




