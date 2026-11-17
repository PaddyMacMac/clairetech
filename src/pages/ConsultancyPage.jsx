import { Button, Eyebrow, HeadingLines, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE, VAT_NOTE } from "../data/siteContent.jsx";
import { consultancySteps, consultancyTopics } from "../data/packages.jsx";

const ConsultancyPage = () => (
  <>
    <PageHero
      tagline="Hands-on help with your AI project."
      title="Build it yourself."
      accent="With an expert beside you."
      text="Not sure where to start with AI, or building your own site or app? Get a written plan, or hands-on help by the hour with no contract."
    />

    <section className="section" id="readiness">
      <div className="container split">
        <div>
          <Eyebrow>NOT SURE WHERE TO START?</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="Fixed price. Written plan.">AI Readiness Review.</HeadingLines>
          </h2>
          <p>
            A 90-minute session to understand how you work, followed by a
            clear plan you can act on, with or without us. {READINESS_REVIEW_PRICE},
            fixed, and credited against an AI Pilot or build booked within 30
            days.
          </p>
          <p className="small">{VAT_NOTE}</p>
          <Button to="/contact#readiness">Book a Readiness Review</Button>
        </div>
        <ul className="checklist">
          {[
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
            Work with an experienced full-stack and AI developer who will plan
            the project with you, build alongside you and make sure it is ready
            for real users. Ideal if you are using AI tools to create your own
            site or app and want it done properly.
          </p>
          <p className="small">{VAT_NOTE}</p>
          <div className="actions">
            <Button to="/contact#consultancy">Book AI consultancy</Button>
            <Button to="/ai-consultancy-cost" light>
              What does AI consultancy cost?
            </Button>
          </div>
        </div>
        <div className="consultancy-session-circuit">
          <WorkflowCircuit
            title="How a session works"
            listLabel="AI consultancy session steps"
            steps={consultancySteps}
          />
        </div>
      </div>
    </section>

    <section className="section services-section">
      <div className="container">
        <SectionTitle
          label="WHAT WE CAN HELP WITH"
          title="Six ways to use your hours."
          text="Bring a project, a problem or just an idea. We will agree the goal at the start of each session."
        />
        <div className="row g-4 service-grid">
          {consultancyTopics.map(([icon, title, text]) => (
            <div className="col-12 col-md-6 col-lg-4" key={title}>
              <article className="card service-card h-100">
                <div className="card-body">
                  <div className="card-top card-heading">
                    <span className="icon-box">
                      <Icon name={icon} />
                    </span>
                    <h3>{title}</h3>
                  </div>
                  <div className="service-copy">
                    <p>{text}</p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionTitle
          label="WHEN YOU NEED MORE THAN ADVICE"
          title="We can also build it for you."
          text="If you would rather hand the work over, explore our website packages and get a quote for a custom application."
        />
        <div className="actions">
          <Button to="/websites" light>
            Compare website packages
          </Button>
          <Button to="/applications" light>
            See applications
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default ConsultancyPage;
