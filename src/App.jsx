import { useEffect } from "react";
import { Footer, Header } from "./components/SiteChrome.jsx";
import { usePageMetadata } from "./hooks/usePageMetadata.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ExamplesPage from "./pages/ExamplesPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import ApplicationsPage from "./pages/ApplicationsPage.jsx";
import ConsultancyPage from "./pages/ConsultancyPage.jsx";
import WebsitesPage from "./pages/WebsitesPage.jsx";
import CostGuidePage from "./pages/CostGuidePage.jsx";
import AreasPage from "./pages/AreasPage.jsx";
import { pathWithoutHash, useRouter } from "./routing/Router.jsx";

// Page titles and descriptions live in src/data/seo.jsx.
const pageRoutes = {
  "/": HomePage,
  "/ai-consultancy": ConsultancyPage,
  "/applications": ApplicationsPage,
  "/websites": WebsitesPage,
  "/examples": ExamplesPage,
  "/about": AboutPage,
  "/faqs": FaqPage,
  "/contact": ContactPage,
  "/privacy": PrivacyPage,
  "/ai-consultancy-cost": CostGuidePage,
  "/manchester": AreasPage,
};

// Old addresses that now point to the new pages. public/index.php sends the
// same permanent redirects on the live server.
const redirects = {
  "/services": "/#services",
  "/packages": "/websites",
  "/work": "/examples",
  "/solutions": "/applications",
  "/areas": "/manchester",
};

const App = () => {
  const { path, navigate } = useRouter();
  const currentPath = pathWithoutHash(path);
  const redirectTo = redirects[currentPath];

  useEffect(() => {
    if (redirectTo) {
      navigate(redirectTo, { replace: true });
    }
  }, [redirectTo, navigate]);
  const Page = pageRoutes[currentPath];

  usePageMetadata({ path: currentPath });

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        {Page ? <Page /> : <NotFoundPage />}
      </main>
      <Footer />
    </>
  );
};

export default App;
