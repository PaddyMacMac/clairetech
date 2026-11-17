import { Button, PageHero } from "../components/SiteComponents.jsx";
import { HOURLY_RATE, READINESS_REVIEW_PRICE, VAT_NOTE } from "../data/siteContent.jsx";

const CostGuidePage = () => (
  <>
    <PageHero
      label="GUIDE"
      tagline="Prices, models and what to check."
      title="What AI consultancy costs."
      accent="In the UK."
      text="A plain guide to what small businesses can expect to pay, and how to judge whether it is worth it."
    />
    <section className="section">
      <div className="container prose">
        <h2>Typical UK prices</h2>
        <p>
          Published UK price guides in 2026 put freelance AI consultants at
          roughly £75 to £180 an hour, or £600 to £1,400 a day. A scoped
          project for a small business usually runs from a few thousand pounds
          to £25,000 for a larger implementation. Rates are higher in London
          and for senior strategy work. Treat these as ranges, not quotes.
        </p>
        <h2>Three ways to pay</h2>
        <p>
          <strong>By the hour</strong> suits advice and getting unstuck. You
          control spending, but you need a clear goal for each session.{" "}
          <strong>A fixed price</strong> suits a defined piece of work, because
          you know the cost before it starts. <strong>A monthly retainer</strong>{" "}
          suits ongoing support and improvements.
        </p>
        <h2>Our prices</h2>
        <p>
          An AI Readiness Review is {READINESS_REVIEW_PRICE}, fixed. Hands-on
          consultancy is {HOURLY_RATE} an hour with no contract. Applications
          are quoted in writing after a free scoping call. {VAT_NOTE}
        </p>
        <h2>What to check before you hire anyone</h2>
        <p>
          Ask what you will have at the end, who owns the code and data, how
          your customer information is protected under UK GDPR, and what
          happens if the result is not good enough. Then ask whether the work
          will save you more than it costs within a year. If nobody can
          answer that, wait.
        </p>
        <div className="actions">
          <Button to="/ai-consultancy#readiness">Book a Readiness Review</Button>
          <Button to="/contact" light>
            Discuss your project
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default CostGuidePage;
