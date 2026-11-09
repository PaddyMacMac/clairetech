import { useEffect, useState } from "react";
import { AppLink, useRouter } from "../routing/Router.jsx";
import { BrandLogo, Button } from "./SharedComponents.jsx";
import { CloseIcon, MailIcon, MapPinIcon, MenuIcon } from "./Icons.jsx";
import { navigationLinks, pageIcons } from "../data/siteContent.jsx";

const sectionIds = {
  "/": "home",
  "/services": "services",
  "/portfolio": "portfolio",
  "/about": "about",
  "/faqs": "faqs",
  "/contact": "contact",
};

const SectionAwareLink = ({ path, label, onClick }) => {
  const { path: currentPath, hash } = useRouter();
  const Icon = pageIcons[path];
  const sectionId = sectionIds[path];

  if (currentPath === "/" && sectionId) {
    return (
      <a
        href={`#${sectionId}`}
        aria-current={
          hash === sectionId
            ? "location"
            : !hash && path === "/"
              ? "page"
              : undefined
        }
        onClick={onClick}
      >
        <Icon size={19} aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <AppLink to={path} onClick={onClick}>
      <Icon size={19} aria-hidden="true" />
      <span>{label}</span>
    </AppLink>
  );
};

const ContactNavigationLink = ({ onClick }) => {
  const { path } = useRouter();

  if (path === "/") {
    return (
      <a href="#contact" className="btn btn-dark" onClick={onClick}>
        <MailIcon className="ic" aria-hidden="true" />
        <span>Get in touch</span>
      </a>
    );
  }

  return (
    <Button
      to="/contact"
      variant="dark"
      icon={MailIcon}
      iconLeft
      onClick={onClick}
    >
      Get in touch
    </Button>
  );
};

const SiteHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { path } = useRouter();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [path]);

  useEffect(() => {
    const closeMenuOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeMenuOnEscape);
    return () => window.removeEventListener("keydown", closeMenuOnEscape);
  }, []);

  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen);
  const MenuStateIcon = isMenuOpen ? CloseIcon : MenuIcon;
  const primaryLinks = navigationLinks.filter(
    ([route]) => route !== "/contact",
  );

  return (
    <header className="header">
      <div className="wrap bar">
        <AppLink to="/" aria-label="ClaireTech.uk home">
          <BrandLogo />
        </AppLink>
        <nav
          id="site-nav"
          className={`nav${isMenuOpen ? " open" : ""}`}
          aria-label="Main"
        >
          {primaryLinks.map(([route, label]) => (
            <SectionAwareLink
              key={route}
              path={route}
              label={label}
              onClick={() => setIsMenuOpen(false)}
            />
          ))}
          <ContactNavigationLink onClick={() => setIsMenuOpen(false)} />
        </nav>
        <button
          type="button"
          className="menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={toggleMenu}
        >
          <MenuStateIcon size={22} />
        </button>
      </div>
    </header>
  );
};

const FooterNavigationLink = ({ path, label }) => (
  <SectionAwareLink path={path} label={label} />
);

const SiteFooter = () => (
  <footer className="footer">
    <div className="wrap foot">
      <div>
        <BrandLogo variant="dark" />
        <p>Websites that work. Software that fits.</p>
      </div>
      <nav aria-label="Footer">
        {navigationLinks.map(([route, label]) => (
          <FooterNavigationLink key={route} path={route} label={label} />
        ))}
      </nav>
      <p className="small">
        <span>
          © {new Date().getFullYear()} ClaireTech. All rights reserved.
        </span>
        <span className="loc footer-note">
          <MapPinIcon size={16} aria-hidden="true" />
          Manchester, working with businesses across the UK
        </span>
      </p>
    </div>
  </footer>
);

export { SiteFooter, SiteHeader };
