import { Button, PageHero } from "../components/SiteComponents.jsx";

const NotFoundPage = () => (
  <>
    <PageHero
      tagline="Find your way back to ClaireTech."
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
