import { Process } from "../components/PageSections.jsx";
import {
  CTA,
  Eyebrow,
  HeadingLines,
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
      tagline="Practical engineering for real businesses."
      title="Clear thinking."
      accent="Careful delivery."
      text="ClaireTech is an AI-focused software consultancy. We help clients build AI-driven websites and applications, and we build them ourselves when you would rather hand the work over."
    />
    <section className="section">
      <div className="container split">
        <div>
          <Eyebrow>THE CLAIRETECH APPROACH</Eyebrow>
          <h2 className="section-title">
            <HeadingLines accent="Technology in service.">Business needs first.</HeadingLines>
          </h2>
          <p>
            We translate business requirements into software that fits your processes. Each project begins with an agreed scope, delivery plan and acceptance criteria, so you understand what will be built and how the result will be assessed.
          </p>
          <p>
            You can work with us three ways: hourly AI consultancy to build with expert help, managed or fixed-price websites, or custom applications quoted after scoping. We assess existing systems, data and operational requirements before recommending an approach.
          </p>
          <p>
            We build with Java and Spring Boot, React, SQL databases and established cloud platforms. Code review, automated testing, documentation and a planned handover support reliable delivery and maintainable systems. Our hourly AI consultancy helps you plan, build and launch your own project with a developer beside you.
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
  </>
);

export default AboutPage;
