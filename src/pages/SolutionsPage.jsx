import { Sectors } from "../components/PageSections.jsx";
import { Button, Eyebrow, HeadingLines, PageHero } from "../components/SiteComponents.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";

const workflowSteps = [
  { label: "Capture", icon: "mail", text: "A new enquiry arrives", status: "Received" },
  { label: "Connect", icon: "flow", text: "Check & organise the details", statusIcon: "check" },
  { label: "Assist", icon: "ai", text: "Prepare a useful first draft", status: "AI", highlight: true },
  { label: "Approve", icon: "review", text: "A person reviews. Then send.", statusIcon: "check" },
];

const SolutionsPage = () => (
  <>
    <PageHero
      tagline="Connect the tools your team relies on."
      label="YOUR ORGANISATION. YOUR PRIORITIES."
      title="Built around the work."
      accent="And the people doing it."
      text="You do not need a technical brief to get started. Bring the process that takes too long, the website that needs attention or the information you cannot easily find."
    />
    <Sectors />
    <section className="section">
      <div className="container split">
        <div>
          <Eyebrow>AN EXAMPLE, NOT A PROMISE</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="to a clearer workflow.">From scattered enquiries</HeadingLines>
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
        <WorkflowCircuit
          title="Connected workflow"
          listLabel="Illustrative enquiry workflow"
          steps={workflowSteps}
          caption="Illustration"
          footer={["Your tools. Connected.", "Human control, built in."]}
        />
      </div>
    </section>
  </>
);

export default SolutionsPage;
