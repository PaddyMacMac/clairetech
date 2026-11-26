import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { CTA, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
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
    "Engineers who explain things in plain English",
    [
      "ClaireTech is a Manchester software studio. We help businesses, charities and associations take repetitive work off their teams and get more from the systems they already have. Our experience includes production systems for telecoms, utilities, assessment and insurance organisations, and we bring the same discipline to projects of every size.",
      "You deal directly with the people building your solution, from the first call through to launch and ongoing support. We start by understanding how your organisation really works, then agree scope, price and timescale in writing before any development begins.",
    ],
  ],
  [
    "Software that fits how you work",
    [
      "We build and modernise custom software that connects your systems: websites, React applications, Java and Spring Boot services, APIs, data pipelines and desktop tools. Whether you need something new or want to replace an ageing system in stages, we plan for testing, deployment and long-term support from day one, and host on Azure, AWS or an environment agreed with you. You own the custom code we build for you; third-party software has its own licences.",
    ],
  ],
  [
    "AI that does a specific job",
    [
      "We start with a task that costs you time, such as searching documents, drafting replies or routing enquiries, and use AI only where it helps. Document assistants can show supporting sources, and a person approves anything important. Where information is sensitive, we can run language models on infrastructure you control, with data handling agreed for the whole solution.",
    ],
  ],
  [
    "Security, privacy and accountability",
    [
      "We design with UK GDPR in mind, agree data and access requirements before connecting anything, and explain risks and limits in plain English so you can decide with confidence. AI assists your team, and people stay accountable for decisions that call for judgement, responsibility or care.",
    ],
  ],
];

const AboutPage = () => (
  <>
    <PageHero
      title="Technology that works."
      accent="Less admin. More impact."
      text="We help small businesses, sole traders, charities, NGOs and associations across Greater Manchester, the North and the wider UK get more from AI, automation, websites and custom software, so you can spend less time on admin and more on what matters."
    />
    <section className="section about-introduction">
      <div className="container">
        <SectionTitle title="Who we are" accent="and how we work" />
        <div className="split about-layout">
          <div className="prose about-story">
            {story.map(([heading, paragraphs]) => (
              <section key={heading}>
                <h3>{heading}</h3>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          <WorkflowCard
            icon="frontendDevices"
            title="Technologies we work with"
            listLabel="Technologies ClaireTech works with"
            steps={technologyStack}
            paired
          />
        </div>
      </div>
    </section>
    <Band id="our-principles" alt title="Principles we" accent="never compromise">
      <InfoGrid items={principles} label="Our working principles" icon="review" />
    </Band>
    <CTA
      id="about-project-cta"
      title="Let’s talk about your project"
      text="Tell us what you want to improve. We’ll reply within one working day with a clear, practical next step."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default AboutPage;
