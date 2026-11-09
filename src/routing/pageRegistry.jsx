import { AboutPage } from "../pages/AboutPage.jsx";
import { ContactPage } from "../pages/ContactPage.jsx";
import { FaqPage } from "../pages/FaqPage.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { NotFoundPage } from "../pages/NotFoundPage.jsx";
import { ServicesPage } from "../pages/ServicesPage.jsx";
import { PortfolioPage } from "../pages/PortfolioPage.jsx";

const pagesByPath = {
  "/": {
    component: HomePage,
    title: "Websites and Java web apps",
    description:
      "Attract more enquiries, reduce admin and connect your business systems with ClaireTech websites, company email and bespoke software. Manchester-based, working across the UK.",
  },
  "/services": {
    component: ServicesPage,
    title: "Services",
    description:
      "Explore ClaireTech website design, WordPress, company email, hosting, Java applications, database integration and Azure or AWS deployment.",
  },
  "/portfolio": {
    component: PortfolioPage,
    title: "Portfolio",
    description:
      "Explore working ClaireTech examples: a support request portal, SWAPI data explorer and responsive business website, with screenshots and demo links.",
  },
  "/about": {
    component: AboutPage,
    title: "About",
    description:
      "Meet ClaireTech, a two-person web and software team based in Manchester, working with businesses across the UK.",
  },
  "/contact": {
    component: ContactPage,
    title: "Contact",
    description:
      "Discuss your website or software project with ClaireTech. Tell us what you need and get clear next steps.",
  },
  "/faqs": {
    component: FaqPage,
    title: "Frequently asked questions",
    description:
      "Answers about ClaireTech website packages, hosting, email, Java applications, pricing, ownership and ongoing support.",
  },
};

const notFoundPage = {
  component: NotFoundPage,
  title: "Page not found",
  description: "The requested page could not be found.",
};

export const getPageForPath = (path) => pagesByPath[path] ?? notFoundPage;
