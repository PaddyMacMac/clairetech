import { useEffect, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import {
  mobileNavigation,
  mobileSectionByRoute,
  navigation,
  WHATSAPP_URL,
} from "../data/siteContent.jsx";
import { Icon } from "./SiteComponents.jsx";

export const Brand = () => (
  <AppLink to="/" className="brand" aria-label="ClaireTech.uk home">
    <span className="brandmark">
      <img src="/assets/img/brandmark.svg?v=ct-ai-grid-12" alt="" width="52" height="52" />
    </span>
    <span className="brand-wordmark">
      <span className="brand-name">
        Claire<span className="brand-tech">Tech</span>
        <span className="brand-dot">.uk</span>
      </span>
      <small>AI CONSULTANCY · WEBSITES · APPS</small>
    </span>
  </AppLink>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const { path, hash } = useRouter();
  const mobileSection = hash.startsWith("mobile-")
    ? hash
    : mobileSectionByRoute[path.split("#")[0]];

  useEffect(() => {
    setOpen(false);
  }, [path, hash]);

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
          type="button"
          className="menu navbar-toggler"
          aria-expanded={open}
          aria-controls="navigation mobile-page-navigation"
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
              <AppLink className="nav-link" key={path} to={path} onClick={() => setOpen(false)}>
                <Icon name={icon} />
                <span>{label}</span>
              </AppLink>
            ))}
          </div>
        </nav>
        <nav
          id="mobile-page-navigation"
          className={`mobile-nav ${open ? "is-open" : ""}`}
          aria-label="Page sections"
          hidden={!open}
        >
          {mobileNavigation.map(([to, label, sectionId, icon]) => (
            <AppLink
              className="mobile-nav-link"
              key={to}
              to={`/#${sectionId}`}
              onClick={() => setOpen(false)}
              aria-current={mobileSection === sectionId ? "location" : undefined}
            >
              <Icon name={icon} />
              <span>{label}</span>
            </AppLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export const Footer = () => (
  <footer className="site-footer" aria-label="Site footer">
    <div className="container">
      <div className="footer-row">
        <div className="footer-brand">
          <span className="footer-brandmark">
            <img src="/assets/img/brandmark.svg?v=ct-ai-grid-12" alt="" width="29" height="29" />
          </span>
          <span className="footer-copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} ClaireTech.uk
          </span>
        </div>
        <div className="footer-centre">
          <p className="footer-caption">AI consultancy. Websites that work. Software that fits.</p>
          <div className="footer-info">
            <span>Manchester, UK</span>
            <span aria-hidden="true">·</span>
            <AppLink to="/privacy">Privacy</AppLink>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="cookie-settings-link"
              onClick={() => window.dispatchEvent(new Event("clairetech:cookie-settings"))}
            >
              Cookie settings
            </button>
          </div>
        </div>
        <div className="footer-meta">
          <a href="mailto:info@clairetech.uk" aria-label="Email ClaireTech">
            <Icon name="mail" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <Icon name="whatsapp" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);
