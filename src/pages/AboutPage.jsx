import { Process } from "../components/PageSections.jsx";
import {
  CTA,
  Eyebrow,
  Icon,
  PageHero,
  SectionTitle,
} from "../components/SiteComponents.jsx";

const principles = [
  [
    "code",
    "Build for the long term",
    "Maintainable code, documented decisions and a clear handover.",
  ],
  [
    "shield",
    "Keep control of your data",
    "Agree access, providers and deployment choices before connecting information.",
  ],
  [
    "spark",
    "Prove value before scaling",
    "Small pilots and defined success criteria help make better investment decisions.",
  ],
];

const AboutPage = () => (
  <>
    <PageHero
      label="ENGINEERING WITH PURPOSE"
      title={
        <>
          Clear thinking.
          <br />
          <em>Careful delivery.</em>
        </>
      }
      text="ClaireTech provides AI-driven software development and digital consultancy, bringing application engineering, integration and data expertise to organisations across Greater Manchester and the North."
    />
    <section className="section">
      <div className="container split">
        <div>
          <Eyebrow>THE CLAIRETECH APPROACH</Eyebrow>
          <h2>
            Business needs first.
            <br />
            Technology in service.
          </h2>
          <p>
            Good software starts with understanding how work gets done. That
            means listening, challenging assumptions and choosing a solution
            that fits the budget and the people using it.
          </p>
          <p>
            AI-assisted development supports research, prototyping and
            implementation. Engineering judgement, code review, testing and
            security checks remain part of delivery.
          </p>
          <p>
            Experience spans Java and Spring applications, React interfaces,
            SQL databases, cloud deployment, legacy modernisation and applied
            AI integrations.
          </p>
        </div>
        <div className="principles">
          {principles.map(([icon, title, description]) => (
            <article key={title}>
              <Icon name={icon} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="section services-section">
      <div className="container">
        <SectionTitle
          label="HOW DELIVERY WORKS"
          title="Clarity at every stage."
        />
        <Process />
      </div>
    </section>
    <CTA />
  </>
);

export default AboutPage;
