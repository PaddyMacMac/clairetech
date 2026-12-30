import ThemeToggle from "./ThemeToggle.tsx";
import { useEffect, useRef, useState } from "react";
import { AppLink, pathWithoutHash, useRouter } from "../routing/Router.tsx";
import { otherNavigation, serviceNavigation } from "../shared/siteContent.ts";
import { Icon } from "../shared/Icon.tsx";
import { hideMobileWebchatLauncher, openWebchat } from "./webchat.ts";

const Brand = () => (
  <AppLink to="/" className="brand" aria-label="ClaireTech.uk home">
    <span className="brandmark">
      <img src="/assets/img/brandmark.svg?v=ct-monogram-2" alt="" width="52" height="52" />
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
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesMenu = useRef<HTMLDetailsElement>(null);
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
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        if (servicesMenu.current) servicesMenu.current.open = false;
        setOpen(false);
        menuButton.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const servicesActive = serviceNavigation.some(([to]) => to === pathWithoutHash(path));

  return (
    <header className="header">
      <div className="container nav">
        <Brand />
        <ThemeToggle />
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
            <AppLink className="nav-link" to="/" trackCurrent onClick={closeMenu}>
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
                {serviceNavigation.map(([to, label, icon]) => (
                  <AppLink className="nav-link" key={to} to={to} trackCurrent onClick={closeMenu}>
                    <Icon name={icon} />
                    {label}
                  </AppLink>
                ))}
              </div>
            </details>
            {otherNavigation.map(([to, label, icon]) => (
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
              className="nav-link nav-link-cta"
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
