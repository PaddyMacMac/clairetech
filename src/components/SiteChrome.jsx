import { useEffect, useRef, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { BUSINESS_PHONE, navigation, WHATSAPP_URL } from "../data/siteContent.jsx";
import { Icon } from "./SiteComponents.jsx";

export const Brand = () => (
  <AppLink to="/" className="brand" aria-label="ClaireTech.uk home">
    <span className="brandmark">
      <img src="/assets/img/brandmark.svg?v=ct-monogram-1" alt="" width="52" height="52" />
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
  const menuButton = useRef(null);
  const servicesMenu = useRef(null);

  const closeMenu = () => {
    if (servicesMenu.current) servicesMenu.current.open = false;
    setOpen(false);
  };
  const { path, hash } = useRouter();

  useEffect(() => {
    setOpen(false);
  }, [path, hash]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && open) {
        if (servicesMenu.current) servicesMenu.current.open = false;
        setOpen(false);
        menuButton.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="header">
      <div className="container navbar navbar-expand-xl nav" data-bs-theme="light">
        <Brand />
        <div className="compact-nav-actions">
          <AppLink className="nav-pill" to="/" trackCurrent onClick={() => setOpen(false)}>
            <Icon name="home" />
            Home
          </AppLink>
          <a
            className="nav-pill compact-call"
            href={`tel:${BUSINESS_PHONE}`}
            aria-label="Call ClaireTech"
          >
            <Icon name="phone" />
          </a>
          <button
            type="button"
            className="menu navbar-toggler nav-pill"
            aria-expanded={open}
            aria-controls="navigation"
            ref={menuButton}
            onClick={open ? closeMenu : () => setOpen(true)}
          >
            <Icon name={open ? "close" : "menu"} />
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav
          id="navigation"
          className={`collapse navbar-collapse navlinks ${open ? "show" : ""}`}
          aria-label="Main navigation"
        >
          <div className="navbar-nav">
            <details className="services-menu" key={path + hash} ref={servicesMenu}>
              <summary className="nav-link">
                <Icon name="services" /> Services
              </summary>
              <div className="services-menu-links">
                {navigation.slice(0, 3).map(([to, label, icon]) => (
                  <AppLink
                    className="nav-link"
                    key={to}
                    to={to}
                    trackCurrent
                    onClick={closeMenu}
                  >
                    <Icon name={icon} />
                    {label}
                  </AppLink>
                ))}
              </div>
            </details>
            {navigation.slice(3).map(([to, label, icon]) => (
              <AppLink
                className="nav-link"
                key={to}
                to={to}
                trackCurrent
                onClick={() => setOpen(false)}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </AppLink>
            ))}
            <AppLink
              className="nav-link nav-contact"
              to="/contact"
              trackCurrent
              onClick={() => setOpen(false)}
            >
              <Icon name="mail" />
              Contact
            </AppLink>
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
        <div className="footer-brand">
          <span className="footer-brandmark">
            <img src="/assets/img/brandmark.svg?v=ct-monogram-1" alt="" width="29" height="29" />
          </span>
          <span className="footer-copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} ClaireTech.uk
          </span>
        </div>
        <div className="footer-centre">
          <p className="footer-caption">Website design, hosting, AI consultancy and software development.</p>
          <div className="footer-info">
            <span>Manchester, UK</span>
            <span aria-hidden="true">·</span>
            <AppLink to="/privacy">Privacy</AppLink>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              className="cookie-settings-link site-button"
              onClick={() => window.dispatchEvent(new Event("clairetech:cookie-settings"))}
            >
              <Icon name="shield" /> Cookie settings
            </button>
          </div>
        </div>
        <div className="footer-meta">
          <a className="site-button" href="mailto:info@clairetech.uk" aria-label="Email ClaireTech">
            <Icon name="mail" />
          </a>
          <a
            className="site-button"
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
