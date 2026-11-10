import { Sectors } from "../components/PageSections.jsx";
import { Button, Eyebrow, PageHero, Workflow } from "../components/SiteComponents.jsx";
import { CTA } from "../components/SiteComponents.jsx";

const SolutionsPage = () => (
  <>
    <PageHero
      label="YOUR ORGANISATION. YOUR PRIORITIES."
      title={
        <>
          Built around the work.
          <br />
          <em>And the people doing it.</em>
        </>
      }
      text="You do not need a technical brief to get started. Bring the process that takes too long, the website that needs attention or the information you cannot easily find."
    />
    <Sectors />
    <section className="section">
      <div className="container split">
        <div>
          <Eyebrow>AN EXAMPLE, NOT A PROMISE</Eyebrow>
          <h2>
            From scattered enquiries
            <br />
            to a clearer workflow.
          </h2>
          <p>
            For a builder or trade business, an enquiry form can collect the
            job location, photographs and requirements. A connected system can
            record the request and prepare a reply for approval, ready for a
            quote.
          </p>
          <p>
            Start with a single enquiry source and measure missed requests,
            handling time and error rates. Expand only when the pilot shows a
            useful result.
          </p>
          <Button>Explore your use case</Button>
        </div>
        <Workflow />
      </div>
    </section>
    <CTA />
  </>
);

export default SolutionsPage;
