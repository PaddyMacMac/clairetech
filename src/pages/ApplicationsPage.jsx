import { ConsultancyStrip, PackageGrid, PriceNote } from "../components/PageSections.jsx";
import { AppLink } from "../routing/Router.jsx";
import { Button, Eyebrow, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { applicationPackages } from "../data/packages.jsx";
import { HOURLY_RATE_LABEL } from "../data/siteContent.jsx";

const ApplicationsPage = () => (
  <>
    <PageHero
      title="Custom applications"
      accent="for web and desktop"
      text="We design and build customer portals, internal workflow tools and AI assistants that search your documents. Get a written quote before development starts."
    />
    <section className="section packages" id="applications">
      <div className="container">
        <SectionTitle
          label="CUSTOM SOFTWARE"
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
        <PriceNote />
        <aside className="consultancy-strip" id="automation">
          <div>
            <Eyebrow>REPETITIVE WORK?</Eyebrow>
            <h3>AI workflow automation</h3>
            <p>
              AI that drafts replies to enquiries, summarises quote requests and files documents,
              connected to the tools you already use. Anything important is approved by a person.
              Support plans available. Quoted after a short review.
            </p>
          </div>
          <Button to="/contact#automation">Ask about automation</Button>
        </aside>
        <aside className="consultancy-strip">
          <div>
            <Eyebrow>ALREADY HAVE A SYSTEM?</Eyebrow>
            <h3>Application modernisation and support</h3>
            <p>
              We test existing features, upgrade the application in stages and deploy to Azure or
              AWS. Monthly support is available. We quote after a short review.
            </p>
          </div>
          <Button to="/contact#modernise">Ask about modernising</Button>
        </aside>
        <ConsultancyStrip
          title="Building an app with AI tools?"
          text={`Get an experienced developer to plan, review and deploy it with you. ${HOURLY_RATE_LABEL}, no contract.`}
        />
      </div>
    </section>
  </>
);

export default ApplicationsPage;
