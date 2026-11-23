import { PackageGrid } from "../components/PageSections.jsx";
import { AppLink } from "../routing/Router.jsx";
import { Button, CTA, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { InfoDisclosure } from "../components/HomeSections.jsx";
import ResponsiveDetails from "../components/ResponsiveDetails.jsx";
import { applicationPackages } from "../data/packages.jsx";
import { HOURLY_RATE, HOURLY_RATE_LABEL } from "../data/siteContent.jsx";

const typicalProjects = [
  [
    "people",
    "Customer and member portals",
    "A secure place for people to log in, make requests and follow progress.",
  ],
  [
    "flow",
    "Spreadsheet and email replacements",
    "Workflow tools that give your team one shared, reliable source of truth.",
  ],
  [
    "data",
    "Reports and dashboards",
    "Live figures for managers, trustees and funders, without manual copying.",
  ],
  [
    "documents",
    "AI document assistants",
    "Ask questions of your policies, contracts and guidance and see the source.",
  ],
  [
    "cloud",
    "System integrations",
    "Connect your existing tools through APIs so information flows automatically.",
  ],
  [
    "desktop",
    "Desktop data tools",
    "Fast, dependable software that processes, checks and exports your data.",
  ],
];

const applicationServices = [
  {
    id: "automation",
    icon: "automation",
    label: "REPETITIVE WORK?",
    title: "AI workflow automation",
    text: "AI that drafts replies to enquiries, summarises quote requests and files documents, connected to the tools you already use. A person approves anything important. Support plans available. Quoted after a short review.",
    to: "/contact#automation",
    action: "Ask about automation",
  },
  {
    id: "modernise",
    icon: "support",
    label: "ALREADY HAVE A SYSTEM?",
    title: "Application modernisation and support",
    text: "We test what your system does today, upgrade it in careful stages and deploy it securely to Azure or AWS. Monthly support is available. We quote after a short review.",
    to: "/contact#modernise",
    action: "Ask about modernising",
  },
  {
    id: "private-ai",
    icon: "shield",
    label: "DATA MUST STAY IN-HOUSE?",
    title: "Private AI and integrations",
    text: "Connect AI to your existing systems through APIs and MCP, or run a private model on infrastructure you control. Designed around UK GDPR. Quoted after a short review.",
    to: "/contact#automation",
    action: "Ask about private AI",
  },
  {
    id: "build-with-ai",
    icon: "ai",
    label: "PREFER TO BUILD IT YOURSELF?",
    title: "Building an app with AI tools?",
    text: `Work with an experienced engineer to plan, review and deploy it with you. ${HOURLY_RATE_LABEL}, no contract.`,
    to: "/ai-consultancy",
    action: `AI consultancy at ${HOURLY_RATE}/hour`,
  },
];

const ApplicationsPage = () => (
  <>
    <PageHero
      title="Custom applications"
      accent="for web and desktop"
      text="We design, build and support customer and member portals, workflow tools, desktop software and AI assistants that search your documents. You receive a written quote before development starts."
    />
    <section className="section home-band" id="typical-projects">
      <div className="container">
        <SectionTitle title="Software that removes" accent="the manual work" />
        <InfoDisclosure
          icon="webapp"
          summary="Typical application projects"
          items={typicalProjects}
          variant="usecase"
          label="Typical application projects"
        />
      </div>
    </section>
    <section className="section packages" id="applications">
      <div className="container">
        <SectionTitle
          title="Compare application options"
          text="You own the code and data for your custom build."
        />
        <p>
          Start with a <AppLink to="/contact#intro">free 30-minute call</AppLink>. If you need help
          choosing a use case, the £295{" "}
          <AppLink to="/ai-consultancy#readiness">AI Readiness Review</AppLink> gives you a written
          plan before you commission a pilot.
        </p>
        <PackageGrid items={applicationPackages} />
        <div className="application-service-grid">
          {applicationServices.map(({ id, icon, label, title, text, to, action }) => (
            <ResponsiveDetails className="card application-service-card" id={id} key={id}>
              <summary className="application-service-card-heading">
                <span className="icon-box">
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
              </summary>
              <div className="application-service-card-body">
                <p className="eyebrow">{label}</p>
                <p className="application-service-copy">{text}</p>
                <Button to={to}>{action}</Button>
              </div>
            </ResponsiveDetails>
          ))}
        </div>
      </div>
    </section>
    <CTA
      title="Have a project in mind?"
      text="Describe it in a few lines. We’ll reply within one working day with a practical next step and a written quote."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default ApplicationsPage;
