import { useId, useState } from "react";
import { enquiryScenarios } from "./enquiryDemo.ts";
import { Icon } from "../../shared/Icon.tsx";
import WorkflowCircuit from "../../shared/WorkflowCircuit.tsx";

const stepsFor = ({ quote, source, tags, reply, intake }: (typeof enquiryScenarios)[number]) => [
  {
    icon: "mail",
    label: "Someone sends an enquiry",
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
    text: "The assistant highlights key details and prepares a draft for review.",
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
    label: "Your team reviews before sending",
    text: "A person checks the draft and chooses whether to send it.",
    extra: (
      <>
        <blockquote className="enquiry-quote">“{reply}”</blockquote>
        <p className="enquiry-status">Draft awaiting team review</p>
      </>
    ),
  },
];

// An illustrative walk-through of AI-assisted enquiry handling. Visitors pick
// the kind of organisation closest to their own; the same animated circuit
// then follows that enquiry.
const EnquiryDemo = () => {
  const [selected, setSelected] = useState<(typeof enquiryScenarios)[number]["id"]>(
    enquiryScenarios[0].id,
  );
  const baseId = useId();
  const move = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = enquiryScenarios.length - 1;
    const targets: Record<string, number | undefined> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const nextIndex = targets[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    const next = enquiryScenarios[nextIndex];
    setSelected(next.id);
    event.currentTarget.parentElement?.querySelectorAll("button")[nextIndex]?.focus();
  };

  return (
    <figure className="enquiry-demo">
      <div
        className="demo-tabs option-toolbar"
        role="tablist"
        aria-label="Choose the kind of organisation"
      >
        {enquiryScenarios.map(({ id, tab, icon, tone }, index) => (
          <button
            className="demo-tab tone"
            data-tone={tone}
            type="button"
            role="tab"
            id={`${baseId}-${id}`}
            aria-selected={id === selected}
            aria-controls={`${baseId}-${id}-panel`}
            tabIndex={id === selected ? 0 : -1}
            key={id}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => move(event, index)}
          >
            <Icon name={icon} />
            <span>{tab}</span>
          </button>
        ))}
      </div>
      {enquiryScenarios.map((scenario) => (
        <div
          className="demo-tab-panel tone"
          data-tone={scenario.tone}
          role="tabpanel"
          id={`${baseId}-${scenario.id}-panel`}
          aria-labelledby={`${baseId}-${scenario.id}`}
          hidden={scenario.id !== selected}
          tabIndex={0}
          key={scenario.id}
        >
          {scenario.id === selected && (
            <WorkflowCircuit
              listLabel="From enquiry to approved reply"
              steps={stepsFor(scenario)}
              tone={scenario.tone}
              paired
            />
          )}
        </div>
      ))}
    </figure>
  );
};

export default EnquiryDemo;
