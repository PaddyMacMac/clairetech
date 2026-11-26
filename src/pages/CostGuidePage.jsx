import { Button, PageHero } from "../components/SiteComponents.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE } from "../data/siteContent.jsx";

const CostGuidePage = () => (
  <>
    <PageHero
      title="AI consultancy"
      accent="UK pricing guide"
      text="Compare hourly advice, a fixed-price review and a custom build, and see what affects a project quote. Prices are for SMEs, charities, NGOs and associations."
    />
    <section className="section">
      <div className="container">
        <div className="prose cost-guide">
          <h2>What affects the cost?</h2>
          <p>
            A single screen-sharing session is usually enough for a focused task like choosing a
            tool or reviewing a deployment. A build needs a separate quote that accounts for
            integrations, data preparation, hosting, testing and ongoing support.
          </p>
          <h2>Three ways to pay</h2>
          <p>
            <strong>By the hour</strong> suits advice and getting unstuck. You control spending, but
            you need a clear goal for each session. <strong>A fixed price</strong> suits a defined
            piece of work, because you know the cost before it starts.{" "}
            <strong>A monthly retainer</strong> suits ongoing support and improvements.
          </p>
          <h2>Our prices</h2>
          <p>
            An AI Readiness Review is {READINESS_REVIEW_PRICE}, fixed. Hands-on consultancy is{" "}
            {HOURLY_RATE} an hour with no contract. Applications are quoted in writing after a free
            scoping call.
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
            <Button to="/ai-consultancy#readiness" icon="calendar">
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
