import { useEffect } from "react";
import { Footer } from "./layout/Footer.tsx";
import { Header } from "./layout/Header.tsx";
import { usePageMetadata } from "./seo/usePageMetadata.ts";
import AboutPage from "./features/information/AboutPage.tsx";
import ContactPage from "./features/contact/ContactPage.tsx";
import FaqPage from "./features/information/FaqPage.tsx";
import HomePage from "./features/home/HomePage.tsx";
import NotFoundPage from "./routing/NotFoundPage.tsx";
import ExamplesPage from "./features/work/ExamplesPage.tsx";
import PrivacyPage from "./features/information/PrivacyPage.tsx";
import ApplicationsPage from "./features/services/ApplicationsPage.tsx";
import ConsultancyPage from "./features/services/ConsultancyPage.tsx";
import WebsitesPage from "./features/services/WebsitesPage.tsx";
import CostGuidePage from "./features/services/CostGuidePage.tsx";
import AreasPage from "./features/areas/AreasPage.tsx";
import {
  CharitiesPage,
  FundingPage,
  ProfessionalPage,
  TradesPage,
} from "./features/growth/GrowthPages.tsx";
import { pathWithoutHash, useRouter } from "./routing/Router.tsx";

// Page titles and descriptions live in src/seo/seo.ts.
const pageRoutes: Readonly<Record<string, React.ComponentType | undefined>> = {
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
  "/ai-for-trades": TradesPage,
  "/ai-for-professional-services": ProfessionalPage,
  "/ai-for-charities": CharitiesPage,
  "/ai-funding-greater-manchester": FundingPage,
};

// Old addresses that now point to the new pages. public/index.php sends the
// same permanent redirects on the live server.
const redirects: Readonly<Record<string, string | undefined>> = {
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
      <main id="main" tabIndex={-1}>
        {Page ? <Page /> : <NotFoundPage />}
      </main>
      <Footer />
    </>
  );
};

export default App;
