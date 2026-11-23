import { CTA, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { InfoDisclosure, ServiceAreaBand } from "../components/HomeSections.jsx";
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
      title="Technology that works."
      accent="Less admin. More impact."
      text="We help SMEs, sole traders, charities, NGOs and associations across Greater Manchester, the North, the wider UK and Ireland get more from AI, websites and custom software, so you can spend less time on admin and more on what matters."
    />
    <section className="section">
      <div className="container">
        <ServiceAreaBand />
      </div>
      <div className="container split">
        <div>
          <h2 className="about-story-heading">Experience you can rely on</h2>
          <p>
            ClaireTech brings more than 15 years of full-stack software delivery and a first-class
            honours degree in Computer Science to every project. We've built production platforms
            for telecoms, utilities, assessment and insurance, as well as practical software for
            SMEs. You work directly with experienced engineers, from your first conversation through
            to delivery and support.
          </p>
          <h2 className="about-story-heading">Software built to last</h2>
          <p>
            We build websites, React applications, Java and Spring Boot services, APIs, data
            pipelines and desktop tools. We connect systems that need to share information and
            modernise legacy applications in careful stages. Everything is tested and deployed to
            Azure, AWS or hosting agreed with you, and built to be easy to run long after launch.
          </p>
          <h2 className="about-story-heading">AI that starts with a real task</h2>
          <p>
            We start with a real problem and a clear way to tell whether the result helps. That
            might be document search that links answers back to their sources, workflows that take
            care of the routine while your people keep the important decisions, or AI connected to
            the systems you already use. Where data needs to stay in-house, we can use locally
            hosted language models.
          </p>
          <h2 className="about-story-heading">Privacy, security and accountability</h2>
          <p>
            We design around UK GDPR, agree data and access requirements before connecting anything,
            and explain risks and limits in plain English. AI is there to assist your team, and a
            person always stays accountable for the decisions that matter.
          </p>
        </div>
        <div>
          <ResponsiveDetails className="client-details workflow-disclosure about-tech-disclosure">
            <summary className="site-button">
              <Icon name="frontendDevices" /> Technologies we work with
            </summary>
            <div className="card-heading workflow-card-heading">
              <h3>
                <span className="icon-box">
                  <Icon name="frontendDevices" />
                </span>
                Technologies we work with
              </h3>
            </div>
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
