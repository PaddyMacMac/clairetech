import AiCircuitBoard from "../components/AiCircuitBoard.jsx";
import CloudField from "../components/CloudField.jsx";
import { Process } from "../components/PageSections.jsx";
import {
  Button,
  CTA,
  HeadingLines,
  HeroHeadingIntro,
  Icon,
  SectionTitle,
} from "../components/SiteComponents.jsx";
import { HOURLY_RATE, offerings } from "../data/siteContent.jsx";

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
                <HeadingLines accent="Guided by experience.">Build with AI.</HeadingLines>
              </h1>
              <p className="hero-copy">
                We help you build AI-driven websites, hosting and web
                applications, or we build them for you. Work with us by the
                hour at {HOURLY_RATE}, choose a website package, or ask for an
                application quote.
              </p>
              <div className="actions">
                <Button to="/ai-consultancy">AI consultancy · {HOURLY_RATE}/hr</Button>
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
                  <div className="card-top">
                    <span className="icon-box">
                      <Icon name={offer.icon} />
                    </span>
                  </div>
                  <div className="service-copy">
                    <h3>{offer.title}</h3>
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

    <section className="section">
      <div className="container">
        <SectionTitle
          label="FROM IDEA TO EVERYDAY USE"
          title="One clear path forward."
        />
        <Process />
      </div>
    </section>
    <CTA>
      <AiCircuitBoard />
    </CTA>
  </>
);

export default HomePage;
