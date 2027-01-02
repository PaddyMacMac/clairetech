import { Band, InfoGrid } from "../../shared/CardGroups.tsx";
import { FeatureCard, FeatureGrid, PlanGrid } from "../../shared/Cards.tsx";
import { CTA, PageHero, SectionTitle, toneAt } from "../../shared/SiteComponents.tsx";
import { applicationPackages, specialistServices } from "./packages.ts";
import { AppLink } from "../../routing/Router.tsx";
import { READINESS_REVIEW_PRICE } from "../../shared/siteContent.ts";

const typicalProjects = [
  [
    "automation",
    "Automate a routine workflow",
    "Route enquiries, prepare quotes or file reports with clear human approval.",
  ],
  [
    "people",
    "Portals and dashboards",
    "Give customers, members and staff one clear place to make requests and follow progress.",
  ],
  [
    "documents",
    "Document and system search",
    "Find answers in your guidance or connect existing tools so information moves without retyping.",
  ],
];

const ApplicationsPage = () => (
  <>
    <PageHero
      title="Custom software"
      accent="and workflow automation"
      text="Replace spreadsheets and email chains with a portal, dashboard or workflow tool. We add AI where it solves a defined task, and agree scope and price in writing before development starts."
    />

    <Band
      id="typical-projects"
      title="Software that removes"
      accent="the manual work"
      text="Start with the task that takes your team the most time."
    >
      <InfoGrid items={typicalProjects} label="Typical software projects" />
      <p className="section-note">
        See a <AppLink to="/examples#support-request-portal">customer support portal demo</AppLink>.
      </p>
    </Band>

    <section className="section band-alt" id="applications">
      <div className="container">
        <SectionTitle
          title="Choose your"
          accent="starting point"
          text="Choose a defined workflow, a document assistant pilot or a custom application. We agree scope and price before development."
        />
        <p className="section-note">
          Every project starts with a <AppLink to="/contact#intro">free 30-minute call</AppLink>. If
          you need help choosing a use case, the {READINESS_REVIEW_PRICE}{" "}
          <AppLink to="/ai-consultancy#readiness">AI Readiness Review</AppLink> gives you a written
          plan before you commit.
        </p>
        <PlanGrid items={applicationPackages} />
      </div>
    </section>

    <section className="section" id="specialist-services">
      <div className="container">
        <SectionTitle
          title="Other engineering"
          accent="support"
          text="Already have a system or need a specialist review?"
        />
        <FeatureGrid columns={2}>
          {specialistServices.map(({ id, icon, tag, title, text, action }, index) => (
            <FeatureCard
              key={id}
              id={id}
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
      title="Have a project in mind?"
      text="Describe it in a few lines. We aim to reply within one working day with a practical next step and a written quote."
      action="Discuss your project"
      to="/contact#enquiry"
      icon="chat"
    />
  </>
);

export default ApplicationsPage;
