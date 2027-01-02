import { Band } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import { CTA, PageHero, SectionTitle, toneAt } from "../../shared/SiteComponents.tsx";
import { consultancyTopics, safeguards } from "./packages.ts";
import { HOURLY_RATE, READINESS_REVIEW_PRICE } from "../../shared/siteContent.ts";
import { AppLink } from "../../routing/Router.tsx";

const ConsultancyPage = () => (
  <>
    <PageHero
      title="AI and automation"
      accent="that saves your team time"
      image="/assets/img/heroes/about.webp"
      text="Practical AI advice and automation for businesses, charities and membership organisations. Start with a fixed-price review or a focused working session; custom builds are scoped separately."
    />

    <section className="section" id="start-here">
      <div className="container">
        <SectionTitle
          title="Choose your"
          accent="first step"
          text="Compare a fixed-price plan with a focused working session. Larger builds are quoted separately."
        />
        <FeatureGrid columns={2}>
          <FeatureCard
            id="readiness"
            icon="review"
            tag="FIXED PRICE"
            title="AI Readiness Review"
            price={{ amount: READINESS_REVIEW_PRICE, period: "one-off" }}
            priceNote="VAT included"
            text="A 90-minute session, three ranked opportunities, a risk review and a one-page staff policy. Your written plan arrives within three working days."
            action={{ to: "/contact#readiness", label: "Book a Readiness Review" }}
            tone={toneAt(0)}
          />
          <FeatureCard
            id="rate"
            icon="videoCall"
            tag="PAY AS YOU GO"
            title="Focused working session"
            price={{ amount: HOURLY_RATE, period: "per hour" }}
            priceNote="VAT included"
            text="Bring one task. We work through it online, then send brief notes and next steps. No contract; pay only for the time you use."
            action={{ to: "/contact#consultancy", label: "Book a session" }}
            tone={toneAt(1)}
          />
        </FeatureGrid>
      </div>
    </section>

    <section className="section band-alt" id="consultancy-topics">
      <div className="container">
        <SectionTitle title="What we can" accent="help with" />
        <FeatureGrid>
          {consultancyTopics.map(([icon, title, text], index) => (
            <FeatureCard key={title} icon={icon} title={title} text={text} tone={toneAt(index)} />
          ))}
        </FeatureGrid>
        <p className="section-note">
          Want to see an example?{" "}
          <AppLink to="/examples#vectorbase-ai-search">
            Try the VectorBase product search demo
          </AppLink>
          .
        </p>
      </div>
    </section>

    <Band
      id="responsible-ai"
      alt
      title="AI you can"
      accent="stand behind"
      text="We agree the rules before connecting AI to your work or information."
    >
      <FeatureGrid columns={2}>
        {safeguards.map(([icon, title, text], index) => (
          <FeatureCard key={title} icon={icon} title={title} text={text} tone={toneAt(index)} />
        ))}
      </FeatureGrid>
    </Band>

    <CTA
      title="Want to explore an AI use case?"
      text="Tell us what takes time in your organisation. We’ll suggest a practical first step and explain the options."
      action="Book a free 30-minute call"
      to="/contact#intro"
      icon="videoCall"
    />
  </>
);

export default ConsultancyPage;
