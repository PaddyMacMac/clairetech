import { Button, PageHero } from "../components/SiteComponents.jsx";

const NotFoundPage = () => (
  <>
    <PageHero title="Page not found." accent="Try the homepage." />
    <section className="section">
      <div className="container">
        <Button to="/">Back to home</Button>
      </div>
    </section>
  </>
);

export default NotFoundPage;
