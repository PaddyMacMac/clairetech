import { useState } from "react";
import { Button, SectionTitle } from "../../shared/SiteComponents.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { READINESS_REVIEW_PRICE } from "../../shared/siteContent.ts";

const tasks = [
  ["chat", "Replying to enquiries", "An assistant that drafts replies for you to check and send."],
  [
    "documents",
    "Paperwork and reports",
    "Automatic summaries and first drafts from your own notes.",
  ],
  [
    "data",
    "Finding information",
    "Search across your documents that shows the source of each answer.",
  ],
  [
    "flow",
    "Copying between systems",
    "A workflow that moves details once, so nobody retypes them.",
  ],
] as const;

const WORKING_WEEKS = 46;

const SavingsCalculator = () => {
  const [task, setTask] = useState(0);
  const [hours, setHours] = useState(10);
  const [cost, setCost] = useState(18);
  const [share, setShare] = useState(30);
  const saved = Math.round((hours * WORKING_WEEKS * share) / 100);
  const value = (saved * cost).toLocaleString("en-GB");
  const sliders = [
    ["Hours a week your team spends on it", hours, setHours, 1, 60, 1, `${hours} hours`],
    ["Cost of one hour of their time", cost, setCost, 12, 60, 1, `£${cost}`],
    ["Share you think could be automated", share, setShare, 10, 60, 5, `${share}%`],
  ] as const;

  return (
    <section className="section" id="savings">
      <div className="container">
        <SectionTitle
          title="What is admin"
          accent="costing you?"
          text="Pick a job, move the sliders and see what winning some of that time back could be worth."
        />
        <div className="savings">
          <div className="savings-inputs">
            <div className="savings-tasks" role="group" aria-label="Which job takes the most time?">
              {tasks.map(([icon, label], index) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={task === index}
                  onClick={() => setTask(index)}
                >
                  <Icon name={icon} />
                  {label}
                </button>
              ))}
            </div>
            {sliders.map(([label, current, set, min, max, step, shown]) => (
              <label key={label}>
                <span>
                  {label} <strong>{shown}</strong>
                </span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={current}
                  onChange={(event) => set(Number(event.target.value))}
                />
              </label>
            ))}
          </div>
          <div className="savings-result">
            <div aria-live="polite">
              <p className="savings-figure">£{value}</p>
              <p>a year of staff time, about {saved} hours</p>
            </div>
            <h3>A sensible first project</h3>
            <p>{tasks[task][2]}</p>
            <Button to="/contact#readiness" icon="review">
              Check this with a {READINESS_REVIEW_PRICE} review
            </Button>
            <small>
              An estimate from your own figures over {WORKING_WEEKS} weeks, not a promise. It does
              not include build or running costs.
            </small>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SavingsCalculator;
