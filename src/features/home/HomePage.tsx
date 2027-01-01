import InkAnimation from "./InkAnimation.tsx";
import { Band, InfoGrid, TrustPoints } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import Disclosure from "../../shared/Disclosure.tsx";
import EnquiryDemo from "./EnquiryDemo.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { AppLink } from "../../routing/Router.tsx";
import ServiceTicker from "./ServiceTicker.tsx";
import VectorBaseShowcase from "./VectorBaseShowcase.tsx";
import {
  Button,
  CTA,
  Eyebrow,
  HeadingLines,
  HeroHeadingIntro,
  HeroScene,
  SectionTitle,
  toneAt,
} from "../../shared/SiteComponents.tsx";
import {
  audiences,
  homeQuestions,
  offerings,
  processSteps,
  trustPoints,
} from "../../shared/siteContent.ts";

const HomePage = () => (
  <>
    <section className="home-hero">
      <InkAnimation />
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
            We build websites, software and AI tools that cut paperwork and help you answer
            customers faster. Based in Manchester, working with businesses and charities across the
            UK.
          </p>
          <div className="hero-actions">
            <Button to="/contact#intro" icon="videoCall" variant="primary">
              Book a free intro call
            </Button>
            <Button to="/#services" icon="forward">
              Explore our services
            </Button>
            <Button to="/#ai-demo" icon="ai">
              See our AI demo
            </Button>
          </div>
          <TrustPoints items={trustPoints} />
        </div>
        <HeroScene scene="solutions" />
      </div>
    </section>

    <ServiceTicker />

    <section className="section price-accent" id="services">
      <div className="container">
        <SectionTitle
          title="What we can do"
          accent="for you"
          text="Start with one job that takes too long or one thing that isn’t working."
        />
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
      text="Whether you work alone, run a team or look after members, we fit the solution to your budget and the way you already work."
    >
      <InfoGrid items={audiences} label="Organisations we work with" />
      <p className="section-note">
        <AppLink to="/manchester">See the areas we serve</AppLink>
      </p>
    </Band>

    <section className="section band-alt" id="see-it-working">
      <div className="container demo-layout">
        <div className="demo-intro">
          <Eyebrow>AI IN PRACTICE</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="without losing control">Answer enquiries faster</HeadingLines>
          </h2>
          <p>
            Pick the organisation closest to yours and follow an example enquiry. AI writes the
            first draft, and your team checks it before anything is sent.
          </p>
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

    <VectorBaseShowcase />

    <Band
      id="how-we-work"
      alt
      title="From first call"
      accent="to go-live"
      text="You see the price in writing before any work starts, and you see progress as we build."
    >
      <InfoGrid items={processSteps} label="How a ClaireTech project works" numbered />
    </Band>
    <Band id="questions" title="Before you" accent="get in touch">
      <ul className="home-faq" aria-label="Common questions">
        {homeQuestions.map(([icon, question, answer]) => (
          <li key={question}>
            <Disclosure
              className="info-card"
              summaryClassName="home-faq-head"
              summary={
                <>
                  <span className="icon-box">
                    <Icon name={icon} />
                  </span>
                  <h3>{question}</h3>
                </>
              }
            >
              <p>{answer}</p>
            </Disclosure>
          </li>
        ))}
      </ul>
    </Band>
    <CTA
      title="What is taking up your time?"
      text="Tell us in a free 30-minute call. We’ll say honestly whether we can help, suggest a first step and give you a price. No obligation."
    />
  </>
);

export default HomePage;
