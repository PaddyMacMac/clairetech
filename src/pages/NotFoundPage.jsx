import { Button, PageHero } from "../components/SiteComponents.jsx";

const NotFoundPage = () => (
  <>
    <PageHero label="404" title="Page not found." accent="Try the homepage." />
    <div className="container section">
      <Button to="/">Back to home</Button>
    </div>
  </>
);

export default NotFoundPage;
