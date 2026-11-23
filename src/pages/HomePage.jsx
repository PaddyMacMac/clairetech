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
  SectionTitle,
} from "../components/SiteComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import {
  aiUseCases,
  audiences,
  offerings,
  pillars,
  processSteps,
  trustPoints,
} from "../data/siteContent.jsx";
import { HomeBand, InfoDisclosure, TrustPoints } from "../components/HomeSections.jsx";
import { exampleProjects } from "../data/examples.jsx";

const scenarios = [
  [
    "mail",
    "Customer sends a request",
    "A short online form collects the job details, photos and postcode.",
  ],
  [
    "ai",
    "AI summarises and drafts a reply",
    "Key facts are pulled out and a suggested response is prepared.",
  ],
  ["review", "Your team approves and sends", "A person checks every reply before it goes out."],
];

const serviceAreas = [
  "Greater Manchester",
  "North West",
  "North East",
  "UK-wide, online",
  "Ireland, online",
];

const HomePage = () => {
  const [portal] = exampleProjects;

  return (
    <>
      <section className="hero restored-home-hero">
        <CloudField desktopOnly>
          <div className="container hero-content">
            <div className="hero-copy-panel">
              <HeroHeadingIntro icon="home">
                <h1 className="hero-title">
                  <HeadingLines accent="built around you.">
                    AI, websites &amp; software
                  </HeadingLines>
                </h1>
              </HeroHeadingIntro>
              <p className="hero-copy">
                From Greater Manchester to the North West, North East and across the UK, we help
                SMEs, sole traders, charities, NGOs and associations use AI with confidence, win
                more online and replace manual work with software that fits.
              </p>
              <TrustPoints items={trustPoints} />
            </div>
            <HeroOfficeScene scene="solutions" showOnMobile />
          </div>
        </CloudField>
      </section>

      <section className="section services-section client-services" id="services">
        <div className="container">
          <SectionTitle title="AI, web & software" accent="solutions we offer" />
          <ResponsiveDetails className="client-details info-disclosure service-disclosure">
            <summary className="site-button">
              <Icon name="services" /> Services we offer
            </summary>
            <div className="row g-3 service-grid">
              {offerings.map((offer) => (
                <div className="col-12 col-lg-4" key={offer.id}>
                  <ResponsiveDetails className="card service-card offer-card card-disclosure h-100">
                    <summary className="card-heading client-service-heading">
                      <span className="icon-box">
                        <Icon name={offer.icon} />
                      </span>
                      <h3>{offer.title}</h3>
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
          </ResponsiveDetails>
        </div>
      </section>

      <HomeBand
        id="who-we-help"
        title="Made for organisations"
        accent="like yours"
        text="Whether you are a sole trader, a growing business or a charity with a small team, we match the solution to your budget, skills and obligations."
        beforeTitle={
          <aside className="service-area" aria-label="Where we work">
            <div className="service-area-label">
              <span className="icon-box">
                <Icon name="ukIreland" />
              </span>
              <span>Based in Manchester. Working with clients across</span>
            </div>
            <ul aria-label="Areas we serve">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </aside>
        }
      >
        <InfoDisclosure
          icon="people"
          summary="Organisations we work with"
          items={audiences}
          variant="audience"
          label="Organisations we work with"
        />
      </HomeBand>

      <HomeBand
        id="ai-use-cases"
        title="What AI can do"
        accent="for your organisation"
        text="Start with a problem worth solving. We help you choose the right use of AI, test it on real work and keep a person in charge."
      >
        <InfoDisclosure
          icon="ai"
          summary="Practical uses of AI"
          items={aiUseCases}
          variant="usecase"
          label="Practical uses of AI"
        />
      </HomeBand>

      <section className="section client-use-cases">
        <div className="container client-use-case-layout">
          <div>
            <h2 className="section-title">
              <HeadingLines>See it working</HeadingLines>
            </h2>
            <p>
              Follow one enquiry from first message to approved reply, or try our support portal
              demo to see requests raised, tracked and answered in one place.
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
                  <Icon name="webapp" /> Support portal demo
                </AppLink>
              </figcaption>
            </figure>
          </div>
          <ResponsiveDetails className="client-details workflow-disclosure">
            <summary className="site-button">
              <Icon name="flow" /> Example workflows
            </summary>
            <div className="card-heading workflow-card-heading">
              <h3>
                <span className="icon-box">
                  <Icon name="flow" />
                </span>
                Example Workflows
              </h3>
            </div>
            <WorkflowCircuit
              listLabel="Ways ClaireTech can help"
              steps={scenarios.map(([icon, label, text]) => ({ icon, label, text }))}
            />
          </ResponsiveDetails>
        </div>
      </section>
      <HomeBand id="why-clairetech" title="Experienced engineers." accent="Straightforward terms.">
        <InfoDisclosure
          icon="shield"
          summary="Why organisations choose ClaireTech"
          items={pillars}
          variant="pillar"
          label="Why organisations choose ClaireTech"
        />
      </HomeBand>

      <HomeBand
        id="how-we-work"
        className="home-band-alt"
        title="From first call"
        accent="to go-live"
      >
        <InfoDisclosure
          icon="plan"
          summary="Our four-step process"
          items={processSteps}
          variant="usecase"
          label="How a ClaireTech project works"
          numbered
        />
      </HomeBand>
      <CTA />
    </>
  );
};

export default HomePage;
