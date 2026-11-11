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
      text="ClaireTech is a software development house specialising in website design, bespoke Java applications, AI development and AI consultancy. We combine practical technical expertise with clear project planning, quality assurance and ongoing support."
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
            We translate business requirements into software that fits your processes. Each project begins with an agreed scope, delivery plan and acceptance criteria, so you understand what will be built and how the result will be assessed.
          </p>
          <p>
            Our services span responsive website design, Java web and desktop applications, system integration and applied AI. We assess existing systems, data and operational requirements before recommending an approach.
          </p>
          <p>
            We build with Java and Spring Boot, React, SQL databases and established cloud platforms. Code review, automated testing, documentation and a planned handover support reliable delivery and maintainable systems. AI consultancy helps organisations evaluate use cases, select an appropriate architecture and plan a measured rollout.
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
