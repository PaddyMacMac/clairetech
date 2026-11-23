import { CTA, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { InfoDisclosure } from "../components/HomeSections.jsx";
import WorkflowCircuit from "../components/WorkflowCircuit.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";

const serviceAreas = [
  "Greater Manchester",
  "North West",
  "North East",
  "UK-wide, online",
  "Ireland, online",
];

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
  {
    label: "Delivery",
    icon: "launch",
    text: "GitHub with automated testing and deployment for dependable releases",
  },
];

const principles = [
  [
    "chat",
    "Plain English",
    "We explain options without jargon, so you can make confident decisions.",
  ],
  [
    "review",
    "People in charge of AI",
    "AI assists your team. It never replaces their judgement on things that matter.",
  ],
  [
    "validate",
    "Tested before it ships",
    "We test every build with you, using your real content and data.",
  ],
  [
    "shield",
    "Honest about limits",
    "We tell you what AI can and cannot do, and we never promise search rankings.",
  ],
];

const AboutPage = () => (
  <>
    <PageHero
      title="A Manchester"
      accent="software studio"
      text="We help SMEs, sole traders, charities, NGOs and associations across Greater Manchester, the North East and the UK use AI, websites and custom software to do more with less."
    />
    <section className="section">
      <div className="container">
        <aside className="service-area" aria-label="Where we work">
          <div className="service-area-label">
            <span className="icon-box">
              <Icon name="ukIreland" />
            </span>
            <span>Based in Manchester. Working with clients across</span>
          </div>
          <ul aria-label="Areas we serve">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </aside>
      </div>
      <div className="container split">
        <div>
          <h2 className="section-title">Work directly with our engineers</h2>
          <p>
            ClaireTech combines more than 15 years of full-stack software delivery with a
            first-class honours degree in Computer Science. Our experience spans production
            platforms for telecoms, utilities, assessment and insurance, as well as practical
            software for SMEs. It gives us a strong engineering foundation and the judgement to
            choose an approach that fits the work, the people who will use it and the resources
            available. You work directly with experienced engineers from the first conversation
            through delivery and support.
          </p>
          <p>
            Our software work includes React applications, Java and Spring Boot services, desktop
            utilities, APIs and data pipelines. We connect systems that need to share information
            and modernise legacy Java applications in careful stages. Delivery can include automated
            testing, CI/CD and deployment to Azure, AWS or hosting agreed with you. We focus on
            building software that is understandable, dependable and practical to run after launch.
          </p>
          <p>
            For AI projects, we start with a real task and a clear way to judge whether the result
            helps. We build document search that links answers to their sources, automate workflows
            while keeping people responsible for important decisions, and connect AI to existing
            systems. Our experience includes retrieval-augmented generation, Spring AI, MCP
            integrations and locally hosted language models for organisations that need data to stay
            within their own environment.
          </p>
          <p>
            We take privacy, security and accountability seriously. We design around UK GDPR,
            discuss data and access requirements before connecting systems, and explain the limits
            and risks of an approach in plain English. AI is there to assist your team; a person
            remains responsible for decisions that matter.
          </p>
          <p>
            Our commitments are straightforward: scope, ownership, support and price are set out
            before work begins; progress is shared as we build; and the finished work is tested with
            you. At handover, you receive the code and documentation, with ongoing support available
            on agreed terms. Your software, content and data remain under your control.
          </p>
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
    <section className="section home-band" id="our-principles">
      <div className="container">
        <SectionTitle title="Principles we" accent="never compromise" />
        <InfoDisclosure
          icon="review"
          summary="Our working principles"
          items={principles}
          variant="pillar"
          label="Our working principles"
        />
      </div>
    </section>
    <CTA
      title="Let’s talk about your project"
      text="Tell us what you want to improve. We’ll reply within one working day with a clear, practical next step."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default AboutPage;
