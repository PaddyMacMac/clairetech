import CloudField from "../components/CloudField.jsx";
import { Process } from "../components/PageSections.jsx";
import {
  Button,
  CTA,
  Eyebrow,
  HeadingLines,
  HeroHeadingIntro,
  Icon,
  SectionTitle,
} from "../components/SiteComponents.jsx";
import { HOURLY_RATE, offerings } from "../data/siteContent.jsx";
import { consultancyTopics } from "../data/packages.jsx";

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
              <article className={`card service-card offer-card h-100 ${offer.id === "consultancy" ? "consultancy-card" : ""}`}>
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

    <section className="section ai-feature" id="ai-consultancy">
      <div className="container split home-ai-copy">
        <div>
          <Eyebrow>AI CONSULTANCY · {HOURLY_RATE} AN HOUR</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="With an expert beside you.">Build your own website or app.</HeadingLines>
          </h2>
          <p>
            AI tools can produce a website in minutes, but getting it hosted,
            secure and working properly is where most projects stall. We
            guide you through it, one hour at a time.
          </p>
          <ul className="checklist">
            {consultancyTopics.slice(0, 4).map(([, title]) => (
              <li key={title}>
                <Icon name="check" />
                {title}
              </li>
            ))}
          </ul>
          <p className="subtle">
            Pay as you go. No contract. Book only the hours you need.
          </p>
          <Button to="/ai-consultancy">How AI consultancy works</Button>
        </div>
        <aside className="rate-card" aria-label="AI consultancy rate">
          <div className="rate-card-heading">
            <span className="icon-box"><Icon name="ai" /></span>
            <h3>One-to-one AI consultancy</h3>
          </div>
          <p className="rate-card-price">
            <strong>{HOURLY_RATE}</strong>
            <span>per hour</span>
          </p>
          <ul className="checklist">
            <li>
              <Icon name="check" />
              Work together over a video call with screen sharing
            </li>
            <li>
              <Icon name="check" />
              Book only the hours you need
            </li>
            <li>
              <Icon name="check" />
              Get notes and next steps after each session
            </li>
          </ul>
          <Button to="/contact#consultancy">Book a session</Button>
        </aside>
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
    <CTA />
  </>
);

export default HomePage;
