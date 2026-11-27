import { useId, useState } from "react";
import { enquiryScenarios } from "../data/enquiryDemo.jsx";
import { Icon } from "./Icon.jsx";
import WorkflowCircuit from "./WorkflowCircuit.jsx";

const stepsFor = ({ quote, source, tags, reply, intake }) => [
  {
    icon: "mail",
    label: "Customer sends a request",
    text: intake,
    extra: (
      <blockquote className="enquiry-quote">
        “{quote}”<span>{source}</span>
      </blockquote>
    ),
  },
  {
    icon: "ai",
    label: "AI summarises and drafts a reply",
    text: "Key facts are pulled out and a suggested response is prepared.",
    extra: (
      <ul className="enquiry-tags" aria-label="Details pulled from the enquiry">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    ),
  },
  {
    icon: "review",
    label: "Your team approves and sends",
    text: "A person checks every reply before it goes out.",
    extra: (
      <>
        <blockquote className="enquiry-quote">“{reply}”</blockquote>
        <p className="enquiry-status">Waiting for your team to approve</p>
      </>
    ),
  },
];

// An illustrative walk-through of AI-assisted enquiry handling. Visitors pick
// the kind of organisation closest to their own; the same animated circuit
// then follows that enquiry. The content is sample data, and the caption says
// so.
const EnquiryDemo = () => {
  const [selected, setSelected] = useState(enquiryScenarios[0].id);
  const baseId = useId();
  const scenario = enquiryScenarios.find(({ id }) => id === selected);

  const move = (event, index) => {
    const offset = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!offset) return;
    event.preventDefault();
    const next =
      enquiryScenarios[(index + offset + enquiryScenarios.length) % enquiryScenarios.length];
    setSelected(next.id);
    document.getElementById(`${baseId}-${next.id}`)?.focus();
  };

  return (
    <figure className="enquiry-demo">
      <div className="demo-tabs" role="tablist" aria-label="Choose the kind of organisation">
        {enquiryScenarios.map(({ id, tab, icon }, index) => (
          <button
            className="demo-tab"
            type="button"
            role="tab"
            id={`${baseId}-${id}`}
            aria-selected={id === selected}
            aria-controls={`${baseId}-panel`}
            tabIndex={id === selected ? 0 : -1}
            key={id}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => move(event, index)}
          >
            <Icon name={icon} />
            {tab}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-${selected}`}
        key={selected}
      >
        <WorkflowCircuit
          listLabel="From enquiry to approved reply"
          steps={stepsFor(scenario)}
          paired
        />
      </div>
      <figcaption>
        Illustrative example with sample data. Nothing is sent until a person approves it.
      </figcaption>
    </figure>
  );
};

export default EnquiryDemo;
