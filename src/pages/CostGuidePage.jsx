import { Button, PageHero } from "../components/SiteComponents.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE } from "../data/siteContent.jsx";
import { AppLink } from "../routing/Router.jsx";

const CostGuidePage = () => (
  <>
    <PageHero
      className="cost-guide-hero"
      title="How much does AI consultancy"
      accent="cost in the UK?"
      image="/assets/img/heroes/ai-consultancy-cost.webp"
      text={`Compare hands-on AI advice at ${HOURLY_RATE} an hour, a fixed-price ${READINESS_REVIEW_PRICE} Readiness Review and a custom build quoted in writing.`}
    />
    <section className="section">
      <div className="container">
        <div className="prose cost-guide">
          <h2 id="our-prices">Compare ClaireTech’s AI consultancy prices</h2>
          <h3>{HOURLY_RATE} an hour for a focused task</h3>
          <p>
            In a screen-sharing session we can help you choose a tool, review a workflow or get a
            build unstuck. Pay for the hours you use, with no contract. See{" "}
            <AppLink to="/ai-consultancy#rate">how an hourly session works</AppLink> or{" "}
            <AppLink to="/contact#consultancy">enquire about a session</AppLink>.
          </p>
          <h3>{READINESS_REVIEW_PRICE} for an AI Readiness Review</h3>
          <p>
            A 90-minute session for owners, directors and trustees who need a plan. You receive
            three practical opportunities ranked by effort and payoff, the risks to manage, a
            one-page staff policy and a written plan within three working days. See{" "}
            <AppLink to="/ai-consultancy#readiness">everything the review includes</AppLink> or{" "}
            <AppLink to="/contact#readiness">enquire about a Readiness Review</AppLink>.
          </p>
          <h3>A written quote for a pilot or custom build</h3>
          <p>
            If you want a working automation, portal or document assistant, we scope it with you on
            a free call before quoting. We credit the Readiness Review fee against an AI Pilot or
            build booked within 30 days. <AppLink to="/applications">See software options</AppLink>.
          </p>
          <h2>What affects the cost?</h2>
          <p>
            A build quote accounts for integrations, data preparation, hosting, testing and ongoing
            support. If you need regular improvements after launch, ask what a monthly support
            arrangement would cover and what it would cost.
          </p>
          <h2>What to check before hiring</h2>
          <p>
            Ask what you’ll receive, who owns the code and data, how customer or supporter
            information is handled and what support costs after launch. Agree how you’ll measure
            savings or improvements before committing to a build.
          </p>
          <h2>Budgeting as a charity or association</h2>
          <p>
            Start with the fixed-price Readiness Review so trustees and funders can see a clear,
            costed plan. We state scope and price in writing, which makes reporting simple, and we
            can break larger projects into stages that match your funding.
          </p>
          <div className="button-row">
            <Button to="/contact#readiness" icon="calendar" variant="primary">
              Book a Readiness Review
            </Button>
            <Button to="/contact">Discuss your project</Button>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default CostGuidePage;
