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
import { AppLink, useRouter } from "../routing/Router.jsx";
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

const HomePage = () => {
  const [portal] = exampleProjects;
  const { isPhone } = useRouter();
  const Disclosure = isPhone ? ResponsiveDetails : "div";
  const OfferCard = isPhone ? ResponsiveDetails : "div";
  const CardHeading = isPhone ? "summary" : "div";
  const offerDisclosureProps = isPhone ? { initiallyOpen: false } : {};

  return (
    <>
      <section className="hero restored-home-hero">
        <CloudField desktopOnly>
          <div className="container hero-content">
            <div className="hero-copy-panel">
              <HeroHeadingIntro icon="home">
                <h1 className="hero-title">
                  <HeadingLines accent="that work for you.">AI, Websites &amp; Apps</HeadingLines>
                </h1>
              </HeroHeadingIntro>
              <p className="hero-copy">
                We build practical AI, smart websites and custom apps that win you more customers
                and take the busywork off your plate.
                <br />
                <em>
                  Based in Manchester, serving businesses, charities and associations across the UK
                  and Ireland.
                </em>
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
          <Disclosure className="client-details info-disclosure service-disclosure">
            {isPhone && (
              <summary className="site-button service-disclosure-toggle">
                <Icon name="services" /> Services we offer
              </summary>
            )}
            <div className="row g-3 service-grid">
              {offerings.map((offer) => (
                <div className="col-12 col-lg-4" key={offer.id}>
                  <OfferCard
                    {...offerDisclosureProps}
                    className={`card service-card offer-card h-100${isPhone ? " card-disclosure offer-card-disclosure" : ""}`}
                  >
                    <CardHeading className="card-heading client-service-heading">
                      <span className="icon-box">
                        <Icon name={offer.icon} />
                      </span>
                      <h3>{offer.title}</h3>
                    </CardHeading>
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
                  </OfferCard>
                </div>
              ))}
            </div>
          </Disclosure>
        </div>
      </section>

      <HomeBand
        id="who-we-help"
        title="Made for organisations"
        accent="like yours"
        text="Whether you are a sole trader, a growing business or a charity with a small team, we match the solution to your budget, skills and obligations."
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
          <div className="client-demo-panel">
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
          <Disclosure className="client-details workflow-disclosure">
            {isPhone ? (
              <summary className="site-button">
                <Icon name="flow" /> Example workflows
              </summary>
            ) : (
              <div className="card-heading workflow-card-heading">
                <h3>
                  <span className="icon-box">
                    <Icon name="flow" />
                  </span>
                  Example Workflows
                </h3>
              </div>
            )}
            <WorkflowCircuit
              listLabel="Ways ClaireTech can help"
              steps={scenarios.map(([icon, label, text]) => ({ icon, label, text }))}
            />
          </Disclosure>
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
