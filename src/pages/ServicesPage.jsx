import {
  Button,
  ContactCallToAction,
  FaqList,
  IconTile,
  PageBanner,
  SectionHeading,
} from "../components/SharedComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import {
  CheckIcon,
  CodeIcon,
  CodeWindowIcon,
  DatabaseIcon,
  MonitorIcon,
  RocketIcon,
} from "../components/Icons.jsx";
import {
  pageIcons,
  services,
  servicesPackageFeatures,
  starterPackageTerms,
} from "../data/siteContent.jsx";

const projectOptions = [
  {
    title: "Refresh your website",
    text: "For an existing business whose website no longer reflects its services. Bring your key pages, mobile experience and enquiry journey into a clearer, more consistent design.",
    icon: CodeWindowIcon,
    items: [
      "Review your current pages and customer journey",
      "Agree the redesign, content and migration scope",
      "Get a walkthrough for everyday content updates",
    ],
  },
  {
    title: "Simplify everyday admin",
    text: "For teams managing requests, bookings or customer updates through disconnected messages. Start with one workflow and agree the smallest useful application before adding more.",
    icon: CodeIcon,
    items: [
      "Map the steps that cost your team time",
      "Scope a shared portal, queue or internal tool",
      "Plan sign-in, access and integrations around your users",
    ],
  },
  {
    title: "Connect and grow",
    text: "For businesses whose website, data and tools need to work together. Agree a practical integration or cloud-delivery project with clear ownership and room for future changes.",
    icon: DatabaseIcon,
    items: [
      "Review the systems and information you already use",
      "Agree API connections, data ownership and hosting",
      "Plan a phased rollout and separately scoped support",
    ],
  },
];

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <article className={`card lift c${(index % 3) + 1}`}>
      <IconTile icon={Icon} />
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <p className="service-detail">{service.detail}</p>
      <AppLink to="/contact" className="more">
        Discuss your requirements
      </AppLink>
    </article>
  );
};

const ProjectOptionCard = ({ option, index }) => (
  <article className={`card lift c${index + 1}`}>
    <IconTile icon={option.icon} />
    <h3>{option.title}</h3>
    <p>{option.text}</p>
    <ul className="offer-points">
      {option.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    <p className="small offer-quote">Agreed scope · tailored quote</p>
    <AppLink to="/contact" className="more">
      Discuss your project
    </AppLink>
  </article>
);

const PackageTerms = () => (
  <dl className="offer-terms">
    {starterPackageTerms.map(([label, description]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{description}</dd>
      </div>
    ))}
  </dl>
);

const StarterPackage = () => (
  <article className="card price c1">
    <p className="pill">First-year package</p>
    <h3>Business starter</h3>
    <p className="big">£249</p>
    <ul className="ticks dark">
      {servicesPackageFeatures.map((feature) => (
        <li key={feature}>
          <CheckIcon aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
    <Button to="/contact" icon={RocketIcon}>
      Discuss your website
    </Button>
    <PackageTerms />
  </article>
);

const ServicesPage = () => (
  <>
    <PageBanner
      icon={pageIcons["/services"]}
      title="Services built around your business"
      lead="A professional presence online. Less repetitive admin. A dependable technical foundation. Choose a focused service or bring your website, email and software together with one team."
    />
    <section className="wrap sec-s">
      <SectionHeading
        title="From first impression to everyday operations"
        lead="We agree the right scope for your business, explain the choices in plain English and build with future changes in mind."
      />
      <div className="grid2">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
    <section className="wrap sec">
      <SectionHeading
        title="Choose a practical next step"
        lead="Alongside the £249 starter website below, we can shape a focused project around the result your business needs. These options are quoted separately after we agree the scope."
      />
      <div className="grid3">
        {projectOptions.map((option, index) => (
          <ProjectOptionCard key={option.title} option={option} index={index} />
        ))}
      </div>
    </section>
    <section className="wrap sec package-section">
      <div className="package-intro">
        <SectionHeading
          title="A clear starting point for your business"
          lead="Need a straightforward first website? Start with an agreed package, then add the services you need as your business grows."
        />
        <p className="body">
          Larger websites, e-commerce, custom applications, migrations and
          ongoing support are scoped separately. You get a clear quote before
          work begins.
        </p>
      </div>
      <StarterPackage />
    </section>
    <section className="wrap sec faq-section">
      <SectionHeading
        title="Frequently asked questions"
        lead="The details on package scope, renewals, ownership, support and how we work."
      />
      <FaqList />
      <Button to="/faqs" variant="outline">
        Open the FAQs page
      </Button>
    </section>
    <ContactCallToAction />
  </>
);

export { ServicesPage };
