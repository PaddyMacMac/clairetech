import CloudField from "../components/CloudField.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";
import {
  Button,
  CTA,
  HeadingLines,
  HeroHeadingIntro,
  HeroOfficeScene,
  Icon,
} from "../components/SiteComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import { offerings } from "../data/siteContent.jsx";
import { portfolioProjects } from "../data/portfolioProjects.jsx";

const scenarios = [
  [
    "mail",
    "Handle quotes sooner",
    "Collect postcodes, photos and job details in one form. Review a summary and draft reply before sending.",
  ],
  [
    "documents",
    "Find answers in your documents",
    "Let staff ask questions about policies and check the source document.",
  ],
  [
    "support",
    "Keep support requests in view",
    "Let customers submit support requests and track their status in one portal.",
  ],
];

const HomePage = () => {
  const [portal] = portfolioProjects;

  return (
    <>
      <section className="hero restored-home-hero">
        <CloudField desktopOnly>
          {(control) => (
            <div className="container hero-content">
              <div className="hero-copy-panel">
                <HeroHeadingIntro icon="home">
                  <h1 className="hero-title">
                    <HeadingLines accent="Software that fits.">Websites that work.</HeadingLines>
                  </h1>
                </HeroHeadingIntro>
                <p className="hero-copy">
                  Website design, managed hosting, custom applications and one-to-one AI consultancy
                  for businesses, organisations and charities across the UK.
                </p>
                <div className="actions">
                  <Button to="/contact#intro">Book a free 30-minute call</Button>
                  {control}
                </div>
              </div>
              <HeroOfficeScene scene="solutions" showOnMobile />
            </div>
          )}
        </CloudField>
      </section>

      <section className="section services-section client-services" id="services">
        <div className="container">
          <h2 className="section-title">Our AI, website and software services</h2>
          <div className="row g-3 service-grid">
            {offerings.map((offer) => (
              <div className="col-12 col-lg-4" key={offer.id}>
                <ResponsiveDetails className="card service-card offer-card card-disclosure h-100">
                  <summary className="card-heading client-service-heading">
                    <h3>
                      <span className="icon-box">
                        <Icon name={offer.icon} />
                      </span>
                      {offer.title}
                    </h3>
                  </summary>
                  <div className="card-body">
                    <p className="offer-price">
                      {offer.pricePrefix && <span>{offer.pricePrefix}</span>}
                      <strong className={offer.period ? "offer-amount" : "offer-quote"}>
                        {offer.price}
                      </strong>
                      {offer.period && <span>{offer.period}</span>}
                    </p>
                    <p>{offer.text}</p>
                    <Button to={offer.to}>{offer.cta}</Button>
                  </div>
                </ResponsiveDetails>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section client-use-cases">
        <div className="container client-use-case-layout">
          <div>
            <h2 className="section-title">Examples of business automation</h2>
            <p>
              Try the support portal demo to see how customers raise requests and staff track
              replies.
            </p>
            <figure className="client-showcase">
              <div className="client-showcase-image">
                <img
                  src={portal.image}
                  alt="Demo support portal showing the request queue and enquiry form"
                  width={portal.width}
                  height={portal.height}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <AppLink to="/examples" className="showcase-link">
                  <Icon name="webapp" /> Support portal demo <Icon name="forward" />
                </AppLink>
              </figcaption>
            </figure>
          </div>
          <ResponsiveDetails className="client-details workflow-disclosure">
            <summary className="site-button">
              <Icon name="flow" /> Example workflows
            </summary>
            <WorkflowCircuit
              listLabel="Ways ClaireTech can help"
              steps={scenarios.map(([icon, label, text]) => ({ icon, label, text }))}
            />
          </ResponsiveDetails>
        </div>
      </section>
      <CTA />
    </>
  );
};

export default HomePage;
