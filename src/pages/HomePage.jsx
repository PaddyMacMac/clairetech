import CloudField from "../components/CloudField.jsx";
import { Band, InfoGrid, TrustPoints } from "../components/CardGroups.jsx";
import { FeatureCard, FeatureGrid } from "../components/Cards.jsx";
import Disclosure from "../components/Disclosure.jsx";
import EnquiryDemo from "../components/EnquiryDemo.jsx";
import { Icon } from "../components/Icon.jsx";
import { enquiryBenefits } from "../data/enquiryDemo.jsx";
import { AppLink } from "../routing/Router.jsx";
import ServiceTicker from "../components/ServiceTicker.jsx";
import {
  Button,
  CTA,
  Eyebrow,
  HeadingLines,
  HeroHeadingIntro,
  HeroScene,
  SectionTitle,
  toneAt,
} from "../components/SiteComponents.jsx";
import {
  aiUseCases,
  audiences,
  offerings,
  pillars,
  processSteps,
  trustPoints,
} from "../data/siteContent.jsx";

const HomePage = () => (
  <>
    <section className="home-hero">
      <CloudField desktopOnly>
        <div className="container hero-content">
          <div className="hero-copy-panel">
            <HeroHeadingIntro icon="home">
              <h1 className="hero-title">
                <HeadingLines accent="Practical AI for your business.">
                  Less admin. Better systems.
                </HeadingLines>
              </h1>
            </HeroHeadingIntro>
            <p className="hero-copy">
              A Manchester studio helping businesses, sole traders, charities and associations
              across Greater Manchester, the North and the UK save time with AI, automation, custom
              software and websites.
            </p>
            <div className="hero-actions">
              <Button to="/contact#intro" icon="videoCall" variant="primary">
                Book a free intro call
              </Button>
              <Button to="/#services" icon="forward">
                Explore our services
              </Button>
            </div>
            <TrustPoints items={trustPoints} />
          </div>
          <HeroScene scene="solutions" />
        </div>
      </CloudField>
    </section>

    <ServiceTicker />

    <section className="section" id="services">
      <div className="container">
        <SectionTitle title="AI, software & websites" accent="that save you time" />
        <FeatureGrid>
          {offerings.map(
            ({ id, icon, title, price, pricePrefix, period, text, to, cta }, index) => (
              <FeatureCard
                key={id}
                icon={icon}
                title={title}
                price={{ amount: price, prefix: pricePrefix, period }}
                text={text}
                action={{ to, label: cta }}
                tone={toneAt(index)}
              />
            ),
          )}
        </FeatureGrid>
      </div>
    </section>

    <Band
      id="who-we-help"
      alt
      title="Made for organisations"
      accent="like yours"
      text="Whether you are a sole trader, a growing business, an established company or a charity, we match the solution to your budget, skills and obligations."
    >
      <InfoGrid items={audiences} label="Organisations we work with" />
      <p className="section-note">
        Based in Manchester, we work with organisations across Greater Manchester and the North of
        England, and online across the UK.{" "}
        <AppLink to="/manchester">See the areas we serve</AppLink>.
      </p>
    </Band>

    <Band
      id="ai-use-cases"
      title="What AI can do"
      accent="for your organisation"
      text="Start with a problem worth solving. We help you choose the right use of AI, test it on real work and keep a person in charge."
    >
      <InfoGrid items={aiUseCases} label="Practical uses of AI" />
    </Band>

    <section className="section band-alt" id="see-it-working">
      <div className="container demo-layout">
        <div className="demo-intro">
          <Eyebrow>AI IN PRACTICE</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="without losing control">Answer enquiries faster</HeadingLines>
          </h2>
          <p>
            Choose the kind of organisation closest to yours and follow one enquiry from first
            message to approved reply. Your team reviews a ready-made draft instead of writing every
            answer from scratch.
          </p>
          <ul className="benefit-list">
            {enquiryBenefits.map(([icon, title, text]) => (
              <li key={title}>
                <span className="icon-box">
                  <Icon name={icon} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="button-row">
            <Button to="/contact#intro" icon="chat">
              Talk through your enquiries
            </Button>
            <Button to="/examples" icon="briefcase">
              Explore our live demos
            </Button>
          </div>
        </div>
        <Disclosure
          className="panel demo-panel"
          summaryClassName="panel-head"
          summary={
            <>
              <span className="icon-box">
                <Icon name="flow" />
              </span>
              <h3>From enquiry to approved reply</h3>
            </>
          }
        >
          <EnquiryDemo />
        </Disclosure>
      </div>
    </section>

    <Band id="why-clairetech" title="Experienced engineers." accent="Straightforward terms.">
      <InfoGrid items={pillars} label="Why organisations choose ClaireTech" />
    </Band>

    <Band id="how-we-work" alt title="From first call" accent="to go-live">
      <InfoGrid items={processSteps} label="How a ClaireTech project works" numbered />
    </Band>
    <CTA />
  </>
);

export default HomePage;
