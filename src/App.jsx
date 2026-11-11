import { useEffect } from "react";
import { Footer, Header } from "./components/SiteChrome.jsx";
import { usePageMetadata } from "./hooks/usePageMetadata.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import PackagesPage from "./pages/PackagesPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import SolutionsPage from "./pages/SolutionsPage.jsx";
import { useRouter } from "./routing/Router.jsx";

const pageRoutes = {
  "/": [HomePage, "ClaireTech.uk"],
  "/packages": [PackagesPage, "Packages & pricing"],
  "/services": [ServicesPage, "AI, automation, software & website services"],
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
  "ClaireTech specialises in website design, bespoke Java applications, AI development and AI consultancy, with integration, deployment and ongoing support.";

const App = () => {
  const { path } = useRouter();
  const currentPath = path.split("#")[0];
  const [Page, title] = pageRoutes[currentPath] || [];

  usePageMetadata({
    path: currentPath,
    title: title || "Page not found",
    description,
  });

  useEffect(() => {
    const targetId = path.split("#")[1];

    if (targetId) {
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView();
      });
    }
  }, [path]);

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
