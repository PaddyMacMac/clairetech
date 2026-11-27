import { useEffect, useRef, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { navigation, WHATSAPP_URL } from "../data/siteContent.jsx";
import { Icon } from "./Icon.jsx";
import { hideMobileWebchatLauncher, openWebchat } from "./webchat.js";

const Brand = () => (
  <AppLink to="/" className="brand" aria-label="ClaireTech.uk home">
    <span className="brandmark">
      <img src="/assets/img/brandmark.svg?v=ct-monogram-1" alt="" width="52" height="52" />
    </span>
    <span className="brand-wordmark">
      <span className="brand-name">
        Claire<span className="brand-tech">Tech</span>
        <span className="brand-dot">.uk</span>
      </span>
      <small>AI · AUTOMATION · SOFTWARE · WEBSITES</small>
    </span>
  </AppLink>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [chatError, setChatError] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const menuButton = useRef(null);
  const servicesMenu = useRef(null);
  const chatPending = useRef(false);

  useEffect(hideMobileWebchatLauncher, []);

  const openChat = async () => {
    if (chatPending.current) return;

    chatPending.current = true;
    setChatError(false);
    setChatLoading(true);
    try {
      await openWebchat();
    } catch {
      setChatError(true);
    } finally {
      chatPending.current = false;
      setChatLoading(false);
    }
  };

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

  const servicesActive = navigation.slice(0, 3).some(([to]) => to === path.split("#")[0]);

  return (
    <header className="header">
      <div className="container nav">
        <Brand />
        <div className="compact-nav-actions">
          <button
            type="button"
            className="mobile-chat-toggle nav-pill"
            aria-label="Open chat"
            aria-busy={chatLoading}
            onClick={openChat}
          >
            <Icon name="chat" />
            <span>Chat</span>
          </button>
          <button
            type="button"
            className="menu-toggle nav-pill"
            aria-expanded={open}
            aria-controls="navigation"
            ref={menuButton}
            onClick={open ? closeMenu : () => setOpen(true)}
          >
            <Icon name={open ? "close" : "menu"} />
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {chatLoading && (
          <p className="chat-notice" role="status">
            Opening chat…
          </p>
        )}
        {chatError && (
          <p className="chat-notice" role="alert">
            Chat is unavailable. <AppLink to="/contact">Contact us instead.</AppLink>
          </p>
        )}
        <nav
          id="navigation"
          className={open ? "navlinks is-open" : "navlinks"}
          aria-label="Main navigation"
        >
          <div className="navlinks-list">
            <AppLink className="nav-link menu-home" to="/" trackCurrent onClick={closeMenu}>
              <Icon name="home" />
              Home
            </AppLink>
            <details
              className={servicesActive ? "services-menu is-current" : "services-menu"}
              key={path + hash}
              ref={servicesMenu}
            >
              <summary className="nav-link">
                <Icon name="services" /> Services
              </summary>
              <div className="services-menu-links">
                {navigation.slice(0, 3).map(([to, label, icon]) => (
                  <AppLink className="nav-link" key={to} to={to} trackCurrent onClick={closeMenu}>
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
            <AppLink className="nav-link" to="/contact" trackCurrent onClick={() => setOpen(false)}>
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
      <a className="back-to-top" href="#main">
        Back to top ↑
      </a>
      <div className="footer-row">
        <div className="footer-brand">
          <span className="footer-brandmark">
            <img src="/assets/img/brandmark.svg?v=ct-monogram-1" alt="" width="44" height="44" />
          </span>
          <span className="footer-copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} ClaireTech.uk
          </span>
        </div>
        <div className="footer-centre">
          <p className="footer-caption">
            AI &amp; Automation, Custom Software, Websites &amp; Hosting.
          </p>
          <p className="footer-regions">
            Serving Greater Manchester, the North and the whole of the UK.
          </p>
          <div className="footer-info">
            <span>Manchester, UK</span>
            <span aria-hidden="true">·</span>
            <AppLink to="/privacy">Privacy</AppLink>
          </div>
        </div>
        <div className="footer-meta">
          <a
            className="button button-icon"
            href="mailto:info@clairetech.uk"
            aria-label="Email ClaireTech"
          >
            <Icon name="mail" />
          </a>
          <a
            className="button button-icon"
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
