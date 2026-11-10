import { Button, PageHero } from "../components/SiteComponents.jsx";

const NotFoundPage = () => (
  <>
    <PageHero
      label="404"
      title="A different direction."
      text="That page could not be found."
    />
    <div className="container section">
      <Button to="/">Back to home</Button>
    </div>
  </>
);

export default NotFoundPage;
