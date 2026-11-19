import { useEffect } from "react";
import { Footer, Header } from "./components/SiteChrome.jsx";
import AnalyticsConsent from "./components/AnalyticsConsent.jsx";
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
import { PageScope, useRouter } from "./routing/Router.jsx";
import { mobileSectionIds } from "./routing/mobileSections.js";

// Page titles and descriptions live in src/data/seo.jsx.
const pageRoutes = {
  "/": HomePage,
  "/ai-consultancy": ConsultancyPage,
  "/websites": WebsitesPage,
  "/applications": ApplicationsPage,
  "/examples": ExamplesPage,
  "/about": AboutPage,
  "/faqs": FaqPage,
  "/contact": ContactPage,
  "/privacy": PrivacyPage,
  "/ai-consultancy-cost": CostGuidePage,
};

// Old addresses that now point to the new pages.
const redirects = {
  "/services": "/#services",
  "/packages": "/websites",
  "/work": "/examples",
  "/portfolio": "/examples",
  "/solutions": "/applications#automation",
};

const App = () => {
  const { path, navigate, isPhone } = useRouter();
  const currentPath = path.split("#")[0];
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
        {isPhone && mobileSectionIds[currentPath] ? (
          Object.entries(mobileSectionIds).map(([sectionPath, id]) => {
            const SectionPage = pageRoutes[sectionPath];
            return (
              <div id={id} className="mobile-page-section" tabIndex="-1" key={sectionPath}>
                <PageScope value={sectionPath}>
                  <SectionPage />
                </PageScope>
              </div>
            );
          })
        ) : Page ? (
          <Page />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
      <AnalyticsConsent path={currentPath} />
    </>
  );
};

export default App;
