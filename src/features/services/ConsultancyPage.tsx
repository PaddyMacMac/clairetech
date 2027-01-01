import { Band, InfoGrid } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid } from "../../shared/Cards.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { WorkflowCard } from "../../shared/WorkflowCircuit.tsx";
import {
  Button,
  CTA,
  Eyebrow,
  HeadingLines,
  PageHero,
  SectionTitle,
  toneAt,
} from "../../shared/SiteComponents.tsx";
import { consultancyTopics, readinessDeliverables, sessionSteps } from "./packages.ts";
import { HOURLY_RATE, READINESS_REVIEW_PRICE } from "../../shared/siteContent.ts";
import { AppLink } from "../../routing/Router.tsx";

const safeguards = [
  [
    "review",
    "People stay in charge",
    "AI drafts and suggests. Your team approves anything that matters before it reaches a customer, member or funder.",
  ],
  [
    "documents",
    "Check supporting sources",
    "Document assistants can show supporting sources, so staff can check answers against the material.",
  ],
  [
    "key",
    "Private when it needs to be",
    "Where information is sensitive, assistants can run on a private model that you control.",
  ],
  [
    "shield",
    "Written staff policy",
    "A clear one-page policy on which tools to use, what never to paste into them and who checks the output.",
  ],
];

const ConsultancyPage = () => (
  <>
    <PageHero
      title="AI and automation"
      accent="for your organisation"
      image="/assets/img/heroes/about.webp"
      text={`Practical AI advice, staff policies and automation for businesses, charities and membership organisations. Start with a session at ${HOURLY_RATE} an hour or a ${READINESS_REVIEW_PRICE} written AI Readiness Review; software builds are scoped separately.`}
    />

    <section className="section" id="readiness">
      <div className="container split">
        <div>
          <Eyebrow>NOT SURE WHERE TO START?</Eyebrow>
          <h2 className="section-title">
            <HeadingLines stacked accent="Fixed price, written plan.">
              AI Readiness Review.
            </HeadingLines>
          </h2>
          <p>
            For owners, directors and trustees who want a clear, safe starting point. The{" "}
            {READINESS_REVIEW_PRICE} review includes a 90-minute session and a written plan for your
            organisation. We credit the fee against an AI Pilot or build booked within 30 days.
          </p>
          <div className="button-row">
            <Button to="/contact#readiness" icon="calendar" variant="primary">
              Book a Readiness Review
            </Button>
            <Button to="/ai-consultancy-cost#our-prices">Compare AI consultancy prices</Button>
          </div>
        </div>
        <ul className="checklist panel">
          {readinessDeliverables.map(([icon, item]) => (
            <li key={item}>
              <Icon name="check" />
              <Icon name={icon} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="section band-alt" id="rate">
      <div className="container split">
        <div>
          <Eyebrow>SIMPLE HOURLY PRICING</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="Book only what you need.">{HOURLY_RATE} an hour.</HeadingLines>
          </h2>
          <p>
            Share your screen and work through a specific task with us, whether that is planning,
            building, reviewing or getting unstuck. Pay for the hours you use, with no contract.
          </p>
          <div className="button-row">
            <Button to="/contact#consultancy" icon="calendar" variant="primary">
              Book a session
            </Button>
            <Button to="/ai-consultancy-cost#our-prices">Compare AI consultancy prices</Button>
          </div>
        </div>
        <WorkflowCard
          icon="flow"
          title="How a session works"
          listLabel="How an hourly session works"
          steps={sessionSteps}
          paired
        />
      </div>
    </section>

    <section className="section" id="consultancy-topics">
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
      text="Every engagement is built around the same four safeguards."
    >
      <InfoGrid items={safeguards} label="Our AI safeguards" />
    </Band>

    <CTA
      title="Want software, not just advice?"
      text="Compare managed websites, or ask for a written quote for custom software built and supported by us."
      action="See software options"
      to="/applications"
      icon="webapp"
    />
  </>
);

export default ConsultancyPage;
