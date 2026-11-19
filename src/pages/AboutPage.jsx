import { Button, HeadingLines, Icon, PageHero } from "../components/SiteComponents.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";

const technologyStack = [
  {
    label: "Frontend",
    icon: "frontendDevices",
    text: "React and Vite with TypeScript or JavaScript",
  },
  { label: "Backend", icon: "springBoot", text: "Java and Spring Boot" },
  { label: "Spring AI", icon: "ai", text: "OpenAI, Claude, Gemini, Ollama and others" },
  {
    label: "Data and document search",
    icon: "data",
    text: "SQL databases for application data and vector stores for searching your documents",
  },
  { label: "Hosting", icon: "cloud", text: "Azure, AWS or self-hosting" },
];

const AboutPage = () => (
  <>
    <PageHero
      label="About"
      title="A Manchester"
      accent="software studio"
      text="We work with businesses, organisations and charities across the UK, with a focus on websites and software for tradespeople, sole traders, takeaways, cafés and restaurants."
    />
    <section className="section">
      <div className="container split">
        <div>
          <h2 className="section-title">
            <HeadingLines accent="with our developers">Work directly</HeadingLines>
          </h2>
          <p>
            Our developers bring over 15 years of full-stack software engineering experience, backed
            by a first-class honours degree in Computer Science. We build and support websites, web
            applications and desktop tools using React, TypeScript, Java, Spring Boot and JavaFX.
          </p>
          <p>
            In AI consultancy sessions, we help you identify a task worth automating and test it on
            real work. We build assistants that search your documents, connect AI to your existing
            tools through MCP and deploy private models when data needs to stay in-house. We review
            and test code produced with AI tools.
          </p>
          <p>
            We also connect APIs and databases, modernise Java applications and deploy software to
            Azure or AWS. Before development, we agree the scope and price with you. We test the
            build together, then hand over the code and documentation.
          </p>
          <Button to="/contact#intro">Book a free 30-minute call</Button>
        </div>
        <div>
          <ResponsiveDetails className="client-details">
            <summary className="site-button">
              <Icon name="frontendDevices" /> Technology we work with
            </summary>
            <div className="about-principles-circuit">
              <WorkflowCircuit
                listLabel="Technologies ClaireTech works with"
                steps={technologyStack}
              />
            </div>
          </ResponsiveDetails>
        </div>
      </div>
    </section>
  </>
);

export default AboutPage;
