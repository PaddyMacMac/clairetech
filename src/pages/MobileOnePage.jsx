import { PageSectionContext } from "../components/SiteComponents.jsx";
import AboutPage from "./AboutPage.jsx";
import ApplicationsPage from "./ApplicationsPage.jsx";
import ConsultancyPage from "./ConsultancyPage.jsx";
import ContactPage from "./ContactPage.jsx";
import FaqPage from "./FaqPage.jsx";
import HomePage from "./HomePage.jsx";
import PortfolioPage from "./PortfolioPage.jsx";
import PrivacyPage from "./PrivacyPage.jsx";
import SolutionsPage from "./SolutionsPage.jsx";
import WebsitesPage from "./WebsitesPage.jsx";

const sections = [
  ["mobile-home", "/", HomePage],
  ["mobile-consultancy", "/ai-consultancy", ConsultancyPage],
  ["mobile-websites", "/websites", WebsitesPage],
  ["mobile-applications", "/applications", ApplicationsPage],
  ["mobile-solutions", "/solutions", SolutionsPage],
  ["mobile-portfolio", "/portfolio", PortfolioPage],
  ["mobile-about", "/about", AboutPage],
  ["mobile-faqs", "/faqs", FaqPage],
  ["mobile-contact", "/contact", ContactPage],
  ["mobile-privacy", "/privacy", PrivacyPage],
];

const MobileOnePage = () => (
  <div className="mobile-one-page">
    {sections.map(([id, route, Page]) => (
      <PageSectionContext.Provider value={route} key={id}>
        <section className="mobile-page-section" id={id}>
          <Page />
        </section>
      </PageSectionContext.Provider>
    ))}
  </div>
);

export default MobileOnePage;
