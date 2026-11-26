import { Band, InfoGrid, ServiceAreaBand } from "../components/CardGroups.jsx";
import { CTA, PageHero } from "../components/SiteComponents.jsx";
import { WorkflowCard } from "../components/WorkflowCircuit.jsx";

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

const story = [
  [
    "Engineering you can rely on",
    "ClaireTech is a Manchester software studio. Our work has included production platforms for telecoms, utilities, assessment and insurance organisations, as well as practical software for small businesses. You deal with the engineers doing the work, from your first conversation through to delivery and support.",
  ],
  [
    "Software built to last",
    "We build websites, React applications, Java and Spring Boot services, APIs, data pipelines and desktop tools. We connect systems that need to share information and modernise legacy applications in careful stages. Everything is tested and deployed to Azure, AWS or hosting agreed with you, and built to be easy to run long after launch.",
  ],
  [
    "AI that starts with a real task",
    "We start with a real problem and a clear way to tell whether the result helps. That might be document search that links answers back to their sources, workflows that take care of the routine while your people keep the important decisions, or AI connected to the systems you already use. Where data needs to stay in-house, we can use locally hosted language models.",
  ],
  [
    "Privacy, security and accountability",
    "We design around UK GDPR, agree data and access requirements before connecting anything, and explain risks and limits in plain English. AI is there to assist your team, and a person always stays accountable for the decisions that matter.",
  ],
];

const AboutPage = () => (
  <>
    <PageHero
      title="Technology that works."
      accent="Less admin. More impact."
      text="We help small businesses, sole traders, charities, NGOs and associations across Greater Manchester, the North and the wider UK get more from AI, automation, websites and custom software, so you can spend less time on admin and more on what matters."
    />
    <section className="section">
      <div className="container">
        <ServiceAreaBand />
      </div>
      <div className="container split">
        <div className="prose">
          {story.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <WorkflowCard
          icon="frontendDevices"
          title="Technologies we work with"
          listLabel="Technologies ClaireTech works with"
          steps={technologyStack}
        />
      </div>
    </section>
    <Band id="our-principles" alt title="Principles we" accent="never compromise">
      <InfoGrid items={principles} label="Our working principles" icon="review" />
    </Band>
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
