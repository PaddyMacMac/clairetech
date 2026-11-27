import { Band, InfoGrid } from "../components/CardGroups.jsx";
import { FeatureCard, FeatureGrid, PlanGrid } from "../components/Cards.jsx";
import { CTA, PageHero, SectionTitle, toneAt } from "../components/SiteComponents.jsx";
import { applicationPackages, specialistServices } from "../data/packages.jsx";
import { AppLink } from "../routing/Router.jsx";
import { READINESS_REVIEW_PRICE } from "../data/siteContent.jsx";

const typicalProjects = [
  [
    "flow",
    "Spreadsheet and email replacements",
    "Workflow tools that give your team one shared, reliable source of truth.",
  ],
  [
    "people",
    "Customer and member portals",
    "A secure place for people to log in, make requests and follow progress.",
  ],
  [
    "cloud",
    "System integrations",
    "Connect your existing tools through APIs so information flows automatically.",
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
    "support",
    "Upgrades to existing systems",
    "Move an ageing application to a secure, supported platform in careful stages.",
  ],
];

const ApplicationsPage = () => (
  <>
    <PageHero
      title="Custom software"
      accent="and workflow automation"
      text="We design, build and support portals, dashboards, integrations and AI assistants that replace manual work, with desktop software where it fits. You receive a written quote before development starts."
    />

    <Band id="typical-projects" title="Software that removes" accent="the manual work">
      <InfoGrid items={typicalProjects} label="Typical software projects" icon="webapp" />
      <p className="section-note">
        See how customers and engineers can follow a request in the{" "}
        <AppLink to="/examples#support-request-portal">support request portal demo</AppLink>.
      </p>
    </Band>

    <section className="section band-alt" id="applications">
      <div className="container">
        <SectionTitle
          title="Choose your"
          accent="starting point"
          text="You own the code and data for your custom build."
        />
        <p className="section-note">
          Start with a <AppLink to="/contact#intro">free 30-minute call</AppLink>. If you need help
          choosing a use case, the {READINESS_REVIEW_PRICE}{" "}
          <AppLink to="/ai-consultancy#readiness">AI Readiness Review</AppLink> gives you a written
          plan before you commission anything.
        </p>
        <PlanGrid items={applicationPackages} />
      </div>
    </section>

    <section className="section" id="specialist-services">
      <div className="container">
        <SectionTitle title="Specialist services" accent="when you need them" />
        <FeatureGrid columns={4} label="Specialist services" icon="support">
          {specialistServices.map(({ id, icon, tag, title, text, action }, index) => (
            <FeatureCard
              key={id}
              icon={icon}
              tag={tag}
              title={title}
              text={text}
              action={{ to: `/contact#${id}`, label: action }}
              tone={toneAt(index)}
            />
          ))}
        </FeatureGrid>
      </div>
    </section>

    <CTA
      id="application-project-cta"
      title="Have a project in mind?"
      text="Describe it in a few lines. We’ll reply within one working day with a practical next step and a written quote."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default ApplicationsPage;
