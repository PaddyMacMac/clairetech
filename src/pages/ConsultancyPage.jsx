import {
  Button,
  Eyebrow,
  HeadingLines,
  Icon,
  PageHero,
  SectionTitle,
} from "../components/SiteComponents.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE, VAT_NOTE } from "../data/siteContent.jsx";
import { consultancySteps, consultancyTopics } from "../data/packages.jsx";

const ConsultancyPage = () => (
  <>
    <PageHero
      title="AI consultancy"
      accent="across the UK"
      text={`Book one-to-one AI consultancy at ${HOURLY_RATE} an hour. Get help choosing AI tools, automating tasks, reviewing code or deploying a website or application.`}
    />

    <section className="section" id="readiness">
      <div className="container split">
        <div>
          <Eyebrow>NOT SURE WHERE TO START?</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="Fixed price, written plan.">AI Readiness Review.</HeadingLines>
          </h2>
          <p>
            The {READINESS_REVIEW_PRICE} review includes a 90-minute session and a written plan for
            your business. We credit the fee against an AI Pilot or build booked within 30 days.
          </p>
          <p className="small">{VAT_NOTE}</p>
          <Button to="/contact#intro">Book a free 30-minute call</Button>
        </div>
        <ul className="checklist">
          {[
            "Preparation using the workflow and tools you outline on the intro call",
            "Three practical uses of AI for your business, ranked by effort and payoff",
            "The risks to manage, including UK GDPR and customer data",
            "A one-page AI usage policy for your staff",
            "A written plan within three working days",
          ].map((item) => (
            <li key={item}>
              <Icon name="check" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section" id="rate">
      <div className="container split">
        <div>
          <Eyebrow>SIMPLE HOURLY PRICING</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="Book only what you need.">{HOURLY_RATE} an hour.</HeadingLines>
          </h2>
          <p>
            Share your screen and work through a specific task with a developer. Pay for the hours
            you use, with no contract.
          </p>
          <p className="small">{VAT_NOTE}</p>
          <div className="actions">
            <Button to="/contact#consultancy">Book AI consultancy</Button>
            <Button to="/ai-consultancy-cost">What does AI consultancy cost?</Button>
          </div>
        </div>
        <div className="consultancy-session-circuit">
          <ResponsiveDetails className="client-details workflow-disclosure">
            <summary className="site-button">
              <Icon name="flow" /> How a session works
            </summary>
            <WorkflowCircuit listLabel="AI consultancy session steps" steps={consultancySteps} />
          </ResponsiveDetails>
        </div>
      </div>
    </section>

    <section className="section services-section" id="consultancy-topics">
      <div className="container">
        <ResponsiveDetails className="client-details">
          <summary className="site-button w-100">
            <Icon name="ai" /> What an AI consultant can help with
          </summary>
          <div className="row g-4 service-grid consultancy-topics">
            {consultancyTopics.map(([icon, title, text]) => (
              <div className="col-12 col-md-6 col-lg-4" key={title}>
                <ResponsiveDetails className="card service-card card-disclosure h-100">
                  <summary className="card-top card-heading">
                    <h3>
                      <span className="icon-box">
                        <Icon name={icon} />
                      </span>
                      {title}
                    </h3>
                  </summary>
                  <div className="card-body">
                    <div className="service-copy">
                      <p>{text}</p>
                    </div>
                  </div>
                </ResponsiveDetails>
              </div>
            ))}
          </div>
        </ResponsiveDetails>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionTitle
          label="WHEN YOU NEED MORE THAN ADVICE"
          title="Website design and software development"
          text="Compare managed and fixed-price websites, or request a quote for a custom application."
        />
        <div className="actions">
          <Button to="/websites">Compare website packages</Button>
          <Button to="/applications">See applications</Button>
        </div>
      </div>
    </section>
  </>
);

export default ConsultancyPage;
