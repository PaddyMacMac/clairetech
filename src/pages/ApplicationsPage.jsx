import { ConsultancyStrip, PackageGrid, PriceNote } from "../components/PageSections.jsx";
import { Button, Eyebrow, Icon, PageHero, SectionTitle } from "../components/SiteComponents.jsx";
import { applicationPackages } from "../data/packages.jsx";
import { HOURLY_RATE_LABEL } from "../data/siteContent.jsx";

const ApplicationsPage = () => (
  <>
    <PageHero
      tagline="From standalone tools to connected systems."
      title="Software built"
      accent="around how you work."
      text="Start with an AI Pilot, or have us build a web or desktop application. We agree the scope with you and provide a quote before work begins."
    />
    <section className="section packages" id="applications">
      <div className="container">
        <SectionTitle
          label="THREE WAYS TO START"
          title="Start small."
          accent="Priced up front."
          text="Each option has a clear scope. You own the code and the data."
        />
        <PackageGrid items={applicationPackages} />
        <PriceNote />
        <aside className="consultancy-strip">
          <div>
            <Eyebrow>ALREADY HAVE A SYSTEM?</Eyebrow>
            <h3>Modernise it, then keep it running.</h3>
            <p>
              We add tests around what works, upgrade in careful steps, deploy
              to Azure or AWS, and offer a monthly support plan. Quoted after
              a short review.
            </p>
          </div>
          <Button to="/contact#modernise" light>
            Ask about modernising
          </Button>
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
