import { PageHero } from "../components/SiteComponents.jsx";

const PrivacyPage = () => (
  <>
    <PageHero
      title="How we use"
      accent="your information"
      text="How ClaireTech uses the information you provide in project enquiries."
    />
    <section className="section">
      <div className="container">
        <div className="prose">
          <h2>Project enquiries</h2>
          <p>
            ClaireTech uses the name, email address and project description you provide to respond
            to your enquiry and discuss requested services. Contact info@clairetech.uk with
            questions about your information or to request its correction or deletion.
          </p>
          <h2>Information and providers</h2>
          <p>
            Enquiries may be processed through the website hosting and email providers used to
            receive and reply to messages. Please share only what is needed to discuss your project.
            Additional data-processing arrangements are agreed before project data is accessed.
          </p>
          <h2>Website operation</h2>
          <p>
            The enquiry form submits to the website’s contact service so we can respond to your
            request.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default PrivacyPage;
