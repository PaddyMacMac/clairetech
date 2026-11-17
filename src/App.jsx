import { useEffect, useState } from "react";
import { Footer, Header } from "./components/SiteChrome.jsx";
import {
  FIXED_PRICE_WEBSITE_STARTING_PRICE,
  HOURLY_RATE,
  mobileSectionByRoute,
  WEBSITE_PLAN_STARTING_PRICE,
} from "./data/siteContent.jsx";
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
import MobileOnePage from "./pages/MobileOnePage.jsx";
import { useRouter } from "./routing/Router.jsx";

const pageRoutes = {
  "/": [HomePage, "ClaireTech.uk"],
  "/ai-consultancy": [ConsultancyPage, `AI consultancy at ${HOURLY_RATE} an hour`],
  "/websites": [WebsitesPage, "Website plans and fixed-price packages"],
  "/applications": [ApplicationsPage, "AI assistants, web & desktop applications"],
  "/solutions": [
    SolutionsPage,
    "Digital solutions for businesses & community organisations",
  ],
  "/portfolio": [PortfolioPage, "Software demonstrations"],
  "/about": [AboutPage, "Our approach"],
  "/faqs": [FaqPage, "Frequently asked questions"],
  "/contact": [ContactPage, "Discuss your project"],
  "/privacy": [PrivacyPage, "Enquiry privacy"],
};

const description =
  `AI consultancy at ${HOURLY_RATE} an hour, managed websites from ${WEBSITE_PLAN_STARTING_PRICE} a month, fixed-price sites from ${FIXED_PRICE_WEBSITE_STARTING_PRICE}, and custom applications.`;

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
  const [Page, title] = pageRoutes[currentPath] || [];

  usePageMetadata({
    path: currentPath,
    title: title || "Page not found",
    description,
  });

  useEffect(() => {
    const targetId =
      path.split("#")[1] ||
      (isMobileLayout ? mobileSectionByRoute[currentPath] : undefined);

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
          isMobileLayout ? (
            <MobileOnePage />
          ) : (
            <Page />
          )
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
    </>
  );
};

export default App;
