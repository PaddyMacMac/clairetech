import { PageHero } from "../components/SiteComponents.jsx";

const PrivacyPage = () => (
  <>
    <PageHero
      tagline="Know what happens when you get in touch."
      label="ENQUIRY PRIVACY"
      title="Your information."
      text="How information provided through this website is handled."
    />
    <section className="section">
      <div className="container prose">
        <h2>Project enquiries</h2>
        <p>
          ClaireTech uses the name, email address and project description you provide to respond to
          your enquiry and discuss requested services. Contact info@clairetech.uk with questions
          about your information or to request its correction or deletion.
        </p>
        <h2>Information and providers</h2>
        <p>
          Enquiries may be processed through the website hosting and email providers used to receive
          and reply to messages. Please share only what is needed to discuss your project.
          Additional data-processing arrangements are agreed before project data is accessed.
        </p>
        <h2>Website operation</h2>
        <p>
          With your permission, we use Google Analytics to understand how visitors use the site.
          Google Analytics uses cookies and collects information such as pages viewed, device
          information and an IP address processed by Google. We do not load Google Analytics unless
          you accept analytics cookies. You can change your choice using Cookie settings in the
          footer. The enquiry form submits to the website’s contact service.
        </p>
      </div>
    </section>
  </>
);

export default PrivacyPage;
