import WorkflowCircuit from "./WorkflowCircuit.jsx";

// An illustrative walk-through of AI-assisted enquiry handling, drawn with the
// same animated circuit as the other infographics. The content is sample data,
// and the caption says so.
const steps = [
  {
    icon: "mail",
    label: "Customer sends a request",
    text: "A short online form collects the job details, photos and postcode.",
    extra: (
      <blockquote className="enquiry-quote">
        “Hi, our boiler stopped working this morning and we’re in M20. Can someone visit this week?”
        <span>Website form · 2 photos attached</span>
      </blockquote>
    ),
  },
  {
    icon: "ai",
    label: "AI summarises and drafts a reply",
    text: "Key facts are pulled out and a suggested response is prepared.",
    extra: (
      <ul className="enquiry-tags" aria-label="Details pulled from the enquiry">
        <li>Job: boiler repair</li>
        <li>Area: M20</li>
        <li>Urgency: this week</li>
        <li>2 photos</li>
      </ul>
    ),
  },
  {
    icon: "review",
    label: "Your team approves and sends",
    text: "A person checks every reply before it goes out.",
    extra: (
      <>
        <blockquote className="enquiry-quote">
          “Thanks for getting in touch. We can visit on Thursday morning or Friday afternoon. Which
          suits you best?”
        </blockquote>
        <p className="enquiry-status">Waiting for your team to approve</p>
      </>
    ),
  },
];

const EnquiryDemo = () => (
  <figure className="enquiry-demo">
    <WorkflowCircuit listLabel="From enquiry to approved reply" steps={steps} paired />
    <figcaption>
      Illustrative example with sample data. Nothing is sent until a person approves it.
    </figcaption>
  </figure>
);

export default EnquiryDemo;
