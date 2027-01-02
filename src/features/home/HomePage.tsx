import HeroAtmosphere from "./HeroAtmosphere.tsx";
import { Band, InfoGrid, TrustPoints } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import Disclosure from "../../shared/Disclosure.tsx";
import EnquiryDemo from "./EnquiryDemo.tsx";
import { Icon } from "../../shared/Icon.tsx";
import SavingsCalculator from "./SavingsCalculator.tsx";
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

import { AppLink } from "../../routing/Router.tsx";

const HomePage = () => (
  <>
    <section className="home-hero">
      <HeroAtmosphere />
      <div className="container hero-content">
        <div className="hero-copy-panel">
          <HeroHeadingIntro icon="home">
            <h1 className="hero-title">
              <HeadingLines accent="Practical AI for Manchester organisations.">
                Put AI to work <br />
                on your admin.
              </HeadingLines>
            </h1>
          </HeroHeadingIntro>
          <p className="hero-copy">
            We build websites, software and AI tools that cut paperwork and help you respond to
            customers and members faster. Based in Manchester, working with organisations across the
            UK.
          </p>
          <div className="hero-actions">
            <Button to="/contact#intro" icon="videoCall" variant="primary">
              Book a free 30-minute call
            </Button>
          </div>
          <TrustPoints items={trustPoints} />
        </div>
        <HeroScene scene="solutions" />
      </div>
    </section>

    <ServiceTicker />

    <SavingsCalculator />

    <section className="section price-accent" id="services">
      <div className="container">
        <SectionTitle
          title="Our services"
          accent="and prices"
          text="Find a practical starting point for AI advice, software or a website."
        />
        <FeatureGrid>
          {offerings.map(
            ({ id, icon, title, price, pricePrefix, period, text, to, cta }, index) => (
              <FeatureCard
                key={id}
                icon={icon}
                title={title}
                price={{ amount: price, prefix: pricePrefix, period }}
                priceNote="VAT included"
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
      text="For businesses, charities and membership organisations, we tailor the scope to your work and budget."
    >
      <InfoGrid items={audiences} label="Organisations we work with" />
      <p className="section-note">
        Ideas for <AppLink to="/ai-for-trades">trades</AppLink>,{" "}
        <AppLink to="/ai-for-professional-services">professional firms</AppLink> and{" "}
        <AppLink to="/ai-for-charities">charities</AppLink>. Check the{" "}
        <AppLink to="/ai-funding-greater-manchester">Greater Manchester AI funding guide</AppLink>.
      </p>
    </Band>

    <VectorBaseShowcase />

    <section id="see-it-working" className="section">
      <div className="container">
        <SectionTitle
          title="Answer enquiries faster"
          accent="without losing control"
          text="Example workflow: AI drafts a reply; your team reviews it before sending."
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
      text="Know the plan before work begins, then review and test progress together."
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
      text="Tell us what is slowing your team down. We’ll suggest a practical first step and explain the likely cost. No obligation."
    />
  </>
);

export default HomePage;
