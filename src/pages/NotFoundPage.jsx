import { Button, PageBanner } from "../components/SharedComponents.jsx";
import { HomeIcon } from "../components/Icons.jsx";

const NotFoundPage = () => (
  <>
    <PageBanner
      title="Page not found"
      lead="That page doesn’t exist. Try the menu, or head back home."
    />
    <section className="wrap sec-s">
      <Button to="/" icon={HomeIcon}>
        Back to home
      </Button>
    </section>
  </>
);

export { NotFoundPage };
