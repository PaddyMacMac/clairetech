import { useEffect, useState } from "react";
import { Footer, Header } from "./components/SiteChrome.jsx";
import AnalyticsConsent from "./components/AnalyticsConsent.jsx";
import { mobileSectionByRoute } from "./data/siteContent.jsx";
import { usePageMetadata } from "./hooks/usePageMetadata.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import ApplicationsPage from "./pages/ApplicationsPage.jsx";
import ConsultancyPage from "./pages/ConsultancyPage.jsx";
import WebsitesPage from "./pages/WebsitesPage.jsx";
import SolutionsPage from "./pages/SolutionsPage.jsx";
import CostGuidePage from "./pages/CostGuidePage.jsx";
import MobileOnePage from "./pages/MobileOnePage.jsx";
import { useRouter } from "./routing/Router.jsx";

// Page titles and descriptions live in src/data/seo.jsx.
const pageRoutes = {
  "/": HomePage,
  "/ai-consultancy": ConsultancyPage,
  "/websites": WebsitesPage,
  "/applications": ApplicationsPage,
  "/solutions": SolutionsPage,
  "/portfolio": PortfolioPage,
  "/about": AboutPage,
  "/faqs": FaqPage,
  "/contact": ContactPage,
  "/privacy": PrivacyPage,
  "/ai-consultancy-cost": CostGuidePage,
};

// Pages that always show on their own, even on phones (the others are
// sections of the one-page mobile layout).
const standalonePaths = new Set(["/ai-consultancy-cost"]);

// Old addresses that now point to the new pages.
const redirects = { "/services": "/#services", "/packages": "/websites" };

const App = () => {
  const { path, navigate } = useRouter();
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const currentPath = path.split("#")[0];
  const redirectTo = redirects[currentPath];

  useEffect(() => {
    if (!window.matchMedia) return;

    const mediaQuery = window.matchMedia("(max-width: 767.98px)");
    const updateLayout = () => setIsMobileLayout(mediaQuery.matches);
    updateLayout();
    mediaQuery.addEventListener?.("change", updateLayout);

    return () => mediaQuery.removeEventListener?.("change", updateLayout);
  }, []);

  useEffect(() => {
    if (redirectTo) {
      navigate(redirectTo, { replace: true });
    }
  }, [redirectTo, navigate]);
  const Page = pageRoutes[currentPath];

  usePageMetadata({ path: currentPath });

  useEffect(() => {
    const targetId =
      path.split("#")[1] || (isMobileLayout ? mobileSectionByRoute[currentPath] : undefined);

    if (targetId) {
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView();
      });
    }
  }, [path, currentPath, isMobileLayout]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        {Page ? (
          isMobileLayout && !standalonePaths.has(currentPath) ? (
            <MobileOnePage />
          ) : (
            <Page />
          )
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
