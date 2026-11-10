import { useEffect, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { Icon } from "./SiteComponents.jsx";

const navigation = [
  ["/", "Home", "home"],
  ["/services", "Services", "services"],
  ["/portfolio", "Portfolio", "briefcase"],
  ["/about", "About", "people"],
  ["/faqs", "FAQs", "help"],
  ["/contact", "Contact", "mail"],
];

export const Brand = () => (
  <AppLink to="/" className="brand" aria-label="ClaireTech.uk home">
    <span className="brandmark">
      <img
        src="/assets/img/brandmark.svg?v=ct-ai-grid-12"
        alt=""
        width="52"
        height="52"
      />
    </span>
    <span className="brand-wordmark">
      <span className="brand-name">
        Claire<span className="brand-tech">Tech</span>
        <span className="brand-dot">.uk</span>
      </span>
      <small>WEBSITES · SOFTWARE · PRACTICAL AI</small>
    </span>
  </AppLink>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="header">
      <div className="container navbar navbar-expand-xl nav" data-bs-theme="light">
        <Brand />
        <button
          className="menu navbar-toggler"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          <Icon name={open ? "close" : "menu"} />
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="navigation"
          className={`collapse navbar-collapse navlinks ${open ? "show" : ""}`}
          aria-label="Main navigation"
        >
          <div className="navbar-nav">
            {navigation.map(([path, label, icon]) => (
              <AppLink className="nav-link" key={path} to={path}>
                <Icon name={icon} />
                <span>{label}</span>
              </AppLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export const Footer = () => (
  <footer className="site-footer" aria-label="Site footer">
    <div className="container">
      <div className="footer-row">
        <div className="footer-about">
          <span className="footer-copyright">
            © {new Date().getFullYear()} ClaireTech.uk
          </span>
          <p>Websites that work. Software that fits. Practical AI that helps.</p>
        </div>
        <div className="footer-meta">
          <a href="mailto:info@clairetech.uk">
            <Icon name="mail" />
            info@clairetech.uk
          </a>
          <a href="tel:+447514227397">07514 227397</a>
        </div>
      </div>
    </div>
  </footer>
);
