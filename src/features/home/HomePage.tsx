import InkAnimation from "./InkAnimation.tsx";
import { Band, InfoGrid, TrustPoints } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import Disclosure from "../../shared/Disclosure.tsx";
import EnquiryDemo from "./EnquiryDemo.tsx";
import { Icon } from "../../shared/Icon.tsx";
import ServiceTicker from "./ServiceTicker.tsx";
import VectorBaseShowcase from "./VectorBaseShowcase.tsx";
import {
  Button,
  CTA,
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
              <HeadingLines accent="For businesses, charities & teams.">
                Less admin. <br />
                Better systems.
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
          title="Our services"
          accent="and prices"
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
        <p className="section-note">
          <strong>Prices shown are the prices you pay. No VAT is added on top.</strong>
        </p>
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
    </Band>

    <VectorBaseShowcase />

    <section id="see-it-working" className="section">
      <div className="container">
        <SectionTitle
          title="Answer enquiries faster"
          accent="without losing control"
          text="AI drafts a reply to a sample enquiry; your team checks it before sending."
        />
        <Disclosure
          className="panel tone demo-panel"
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

    <Band
      id="how-we-work"
      alt
      title="From first call"
      accent="to go-live"
      text="You see the price in writing before any work starts, and you see progress as we build."
    >
      <InfoGrid items={processSteps} label="How a ClaireTech project works" numbered />
    </Band>
    <Band id="questions" alt title="Quick" accent="answers">
      <ul className="home-faq" aria-label="Common questions">
        {homeQuestions.map(([icon, question, answer]) => (
          <li key={question}>
            <Disclosure
              className="info-card tone"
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
      text="Tell us what is slowing your team down. We’ll suggest a practical first step and explain the likely cost, with no obligation."
    />
  </>
);

export default HomePage;
