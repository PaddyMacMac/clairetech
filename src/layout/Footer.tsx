import { AppLink } from "../routing/Router.tsx";
import { Icon } from "../shared/Icon.tsx";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE,
  DISPLAY_PHONE,
  WHATSAPP_URL,
  otherNavigation,
  serviceNavigation,
} from "../shared/siteContent.ts";
// The services, then the rest of the site, in footer columns.
const footerColumns = [
  ["Services", [...serviceNavigation, ["/ai-consultancy-cost", "AI consultancy cost"]]],
  [
    "Company",
    [
      // The footer spells out what the Areas page is.
      ...otherNavigation.map(([to, label]) => [
        to,
        to === "/manchester" ? "Areas we serve" : label,
      ]),
    ],
  ],
] as const;

// What a customer can rely on, each point taken from the offers on the site.
const footerAssurances = [
  ["validate", "Fixed-price options"],
  ["documents", "Scope and price agreed in writing"],
  ["cloud", "Hosting, backups and support plans"],
];

const footerContacts = [
  ["mail", `mailto:${BUSINESS_EMAIL}`, BUSINESS_EMAIL],
  ["phone", `tel:${BUSINESS_PHONE}`, DISPLAY_PHONE],
  ["whatsapp", WHATSAPP_URL, "Chat on WhatsApp"],
];

export const Footer = () => (
  <footer className="site-footer" aria-label="Site footer">
    <div className="container">
      <ul className="footer-assurances" aria-label="How we work">
        {footerAssurances.map(([icon, label]) => (
          <li key={label}>
            <Icon name={icon} />
            {label}
          </li>
        ))}
      </ul>
      <div className="footer-grid">
        <div className="footer-brand">
          <AppLink to="/" className="footer-logo" aria-label="ClaireTech.uk home">
            <img src="/assets/img/brandmark.svg?v=ct-monogram-2" alt="" width="44" height="44" />
            <span>ClaireTech.uk</span>
          </AppLink>
          <p className="footer-caption">AI &amp; Automation, Custom Software &amp; Websites.</p>
          <p className="footer-regions">
            <Icon name="location" />
            Serving Greater Manchester, the North and the whole of the UK.
          </p>
        </div>
        {footerColumns.map(([heading, links]) => (
          <nav className="footer-links" aria-label={heading} key={heading}>
            <h2>{heading}</h2>
            <ul>
              {links.map(([to, label]) => (
                <li key={to}>
                  <AppLink to={to}>{label}</AppLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="footer-links footer-contact">
          <h2>Get in touch</h2>
          <ul>
            <li>
              <AppLink to="/contact">Contact</AppLink>
            </li>
            {footerContacts.map(([icon, href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href === WHATSAPP_URL && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <Icon name={icon} />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-info">
        <div className="footer-meta">
          <span className="footer-copyright" suppressHydrationWarning>
            © {new Date().getFullYear()} ClaireTech.uk
          </span>
          <span>Manchester, UK</span>
        </div>
        <div className="footer-utilities">
          <AppLink to="/privacy">Privacy notice</AppLink>
          <a className="back-to-top" href="#main">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
);
