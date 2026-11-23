import {
  Button,
  Eyebrow,
  HeadingLines,
  Icon,
  PageHero,
  SectionTitle,
} from "../components/SiteComponents.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";
import { useRouter } from "../routing/Router.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE } from "../data/siteContent.jsx";
import { InfoDisclosure } from "../components/HomeSections.jsx";

const safeguards = [
  [
    "review",
    "People stay in charge",
    "AI drafts and suggests. Your team approves anything that matters before it reaches a customer, member or funder.",
  ],
  [
    "documents",
    "Answers show their sources",
    "Every answer links back to the document it came from, so staff can check it in seconds.",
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
import { consultancySteps, consultancyTopics } from "../data/packages.jsx";

const ConsultancyPage = () => {
  const { isPhone } = useRouter();
  const Disclosure = isPhone ? ResponsiveDetails : "div";

  return (
    <>
      <PageHero
        title="AI consultancy"
        accent="for UK organisations"
        text={`Hands-on AI consultancy at ${HOURLY_RATE} an hour. We help SMEs, charities, NGOs and associations choose the right tools, automate routine work, build safely with AI and put the results live.`}
      />

      <section className="section" id="readiness">
        <div className="container split">
          <div>
            <Eyebrow>NOT SURE WHERE TO START?</Eyebrow>
            <h2 className="section-title">
              <HeadingLines accent="Fixed price, written plan.">AI Readiness Review.</HeadingLines>
            </h2>
            <p>
              For owners, directors and trustees who want a clear, safe starting point. The{" "}
              {READINESS_REVIEW_PRICE} review includes a 90-minute session and a written plan for
              your organisation. We credit the fee against an AI Pilot or build booked within 30
              days.
            </p>
          </div>
          <ul className="checklist">
            {[
              "Preparation based on the workflows and tools you outline on the intro call",
              "Three practical uses of AI for your organisation, ranked by effort and payoff",
              "The risks to manage, including UK GDPR and customer or supporter data",
              "A one-page AI usage policy for your staff",
              "A written plan within three working days",
            ].map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="rate">
        <div className="container split">
          <div>
            <Eyebrow>SIMPLE HOURLY PRICING</Eyebrow>
            <h2 className="section-title">
              <HeadingLines accent="Book only what you need.">{HOURLY_RATE} an hour.</HeadingLines>
            </h2>
            <p>
              Share your screen and work through a specific task with our engineers, whether that is
              planning, building, reviewing or getting unstuck. Pay for the hours you use, with no
              contract.
            </p>
            <div className="actions paired-actions">
              <Button to="/contact#consultancy" icon="calendar">
                Book AI consultancy
              </Button>
              <Button to="/ai-consultancy-cost">What does AI consultancy cost?</Button>
            </div>
          </div>
          <div className="consultancy-session-circuit">
            <Disclosure className="client-details workflow-disclosure consultancy-workflow-disclosure">
              {isPhone ? (
                <summary className="site-button">
                  <Icon name="flow" /> Example Workflows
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
              <WorkflowCircuit listLabel="AI consultancy session steps" steps={consultancySteps} />
            </Disclosure>
          </div>
        </div>
      </section>

      <section className="section services-section" id="consultancy-topics">
        <div className="container">
          <Disclosure className="client-details consultancy-topics-disclosure">
            {isPhone ? (
              <summary className="site-button consultancy-topics-toggle">
                <Icon name="ai" />
                <span>
                  What an AI consultant can <span className="heading-line-accent">help with</span>
                </span>
              </summary>
            ) : (
              <div className="card-heading workflow-card-heading">
                <h3 className="consultancy-topics-title">
                  What an AI consultant can <span className="heading-line-accent">help with</span>
                </h3>
              </div>
            )}
            <div className="row g-4 service-grid consultancy-topics">
              {consultancyTopics.map(([icon, title, text]) => (
                <div className="col-12 col-md-6 col-lg-4" key={title}>
                  <Disclosure className="card service-card card-disclosure consultancy-topic-card">
                    {isPhone ? (
                      <summary className="card-top card-heading">
                        <h3>
                          <span className="icon-box">
                            <Icon name={icon} />
                          </span>
                          {title}
                        </h3>
                      </summary>
                    ) : (
                      <div className="card-top card-heading consultancy-topic-desktop-heading">
                        <h3>
                          <span className="icon-box">
                            <Icon name={icon} />
                          </span>
                          {title}
                        </h3>
                      </div>
                    )}
                    <div className="card-body">
                      <div className="service-copy">
                        <p>{text}</p>
                      </div>
                    </div>
                  </Disclosure>
                </div>
              ))}
            </div>
          </Disclosure>
        </div>
      </section>

      <section className="section home-band" id="responsible-ai">
        <div className="container">
          <SectionTitle
            title="AI you can"
            accent="stand behind"
            text="Every engagement is built around the same four safeguards."
          />
          <InfoDisclosure
            icon="shield"
            summary="Our four AI safeguards"
            items={safeguards}
            variant="pillar"
            label="Our AI safeguards"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            label="WHEN YOU NEED MORE THAN ADVICE"
            title="Website design and software development"
            text="Compare managed and fixed-price websites, or request a quote for a custom application built and supported by us."
          />
          <div className="actions paired-actions paired-actions-compact">
            <Button to="/websites">Compare website packages</Button>
            <Button to="/applications">See applications</Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ConsultancyPage;
