import { Button, Eyebrow, HeadingLines, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { HOURLY_RATE, VAT_NOTE } from "../data/siteContent.jsx";
import { consultancySteps, consultancyTopics } from "../data/packages.jsx";

const ConsultancyPage = () => (
  <>
    <PageHero
      tagline="Hands-on help with your AI project."
      title="Build it yourself."
      accent="With an expert beside you."
      text="Get hands-on help building your AI-driven website, hosting or web application. Pay by the hour, with no contract."
    />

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
          <Button to="/contact#consultancy">Book AI consultancy</Button>
        </div>
        <div className="principles">
          {consultancySteps.map(([title, text], index) => (
            <article key={title}>
              <span className="step-badge">0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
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
                  <div className="card-top">
                    <span className="icon-box">
                      <Icon name={icon} />
                    </span>
                  </div>
                  <div className="service-copy">
                    <h3>{title}</h3>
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
