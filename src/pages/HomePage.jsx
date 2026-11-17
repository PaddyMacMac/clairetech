import AiCircuitBoard from "../components/AiCircuitBoard.jsx";
import CloudField from "../components/CloudField.jsx";
import {
  Button,
  CTA,
  HeadingLines,
  HeroHeadingIntro,
  Icon,
  SectionTitle,
} from "../components/SiteComponents.jsx";
import { HOURLY_RATE, offerings, READINESS_REVIEW_PRICE } from "../data/siteContent.jsx";

const HomePage = () => (
  <>
    <section className="hero">
      <CloudField>
        {(control) => (
          <div className="container hero-content">
            <div className="hero-copy-panel">
              <HeroHeadingIntro
                icon="home"
                label="AI CONSULTANCY · WEBSITES · APPLICATIONS"
                tagline="From first idea to launch."
              />
              <h1 className="hero-title">
                <HeadingLines accent="Guided by experience.">Put AI to work.</HeadingLines>
              </h1>
              <p className="hero-copy">
                Not sure where to start with AI? We help UK businesses use it
                on the work that eats their week: enquiries, quotes, admin and
                documents. Begin with a {READINESS_REVIEW_PRICE} AI Readiness
                Review, work with a developer by the hour at {HOURLY_RATE}, or
                have us build it for you.
              </p>
              <div className="actions">
                <Button to="/ai-consultancy#readiness">
                  AI Readiness Review · {READINESS_REVIEW_PRICE}
                </Button>
                <Button to="/contact" light>
                  Discuss your project
                </Button>
              </div>
              <div className="hero-location">
                <Icon name="pin" />
                Manchester, UK. Working with clients across the UK.
              </div>
            </div>
            <div className="hero-motion-slot">{control}</div>
          </div>
        )}
      </CloudField>
    </section>

    <section className="section services-section" id="services">
      <div className="container">
        <SectionTitle
          label="THREE WAYS TO WORK WITH US"
          title="Choose how you want to build."
          text="Learn alongside us by the hour, choose a website package, or have us build the application for you. Every price is shown up front."
        />
        <div className="row g-4 service-grid">
          {offerings.map((offer) => (
            <div className="col-12 col-lg-4" key={offer.id}>
              <article
                id={offer.id === "consultancy" ? "ai-consultancy" : undefined}
                className={`card service-card offer-card h-100 ${offer.id === "consultancy" ? "consultancy-card" : ""}`}
              >
                <div className="card-body">
                  <div className="card-top card-heading">
                    <span className="icon-box">
                      <Icon name={offer.icon} />
                    </span>
                    <h3>{offer.title}</h3>
                  </div>
                  <div className="service-copy">
                    <p className="offer-price">
                      <strong>{offer.price}</strong>
                      {offer.period && <span>{offer.period}</span>}
                    </p>
                    <p>{offer.text}</p>
                  </div>
                  <Button to={offer.to} light={offer.id !== "consultancy"}>
                    {offer.cta}
                  </Button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTA>
      <AiCircuitBoard />
    </CTA>
  </>
);

export default HomePage;
