import {
  Button,
  Chip,
  ContactCallToAction,
  IconTile,
  FaqList,
  SectionHeading,
} from "../components/SharedComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  RocketIcon,
} from "../components/Icons.jsx";
import {
  pageIcons,
  processSteps,
  services,
  starterPackageFeatures,
  starterPackageTerms,
} from "../data/siteContent.jsx";

const businessBenefits = [
  "Attract enquiries",
  "Reduce admin",
  "Connect your systems",
];

const serviceBenefits = [
  {
    title: "Attract more enquiries",
    text: "Help customers understand what you offer and make it easy to contact you, on any screen. Clear service pages, reassuring business information and a straightforward enquiry journey give people more reasons to take the next step.",
    icon: services[0].icon,
  },
  {
    title: "Spend less time on admin",
    text: "Bring requests and everyday tasks into a clear workflow, with less copying between emails and spreadsheets. A shared portal can make priorities, ownership and progress easier to see, helping your team spend more time on customers.",
    icon: services[3].icon,
  },
  {
    title: "Bring your systems together",
    text: "Connect your website, company email and business information so your tools work together. Well-planned integrations reduce repeated data entry and help your team work from a more consistent record as the business grows.",
    icon: services[4].icon,
  },
];

const projectStepImages = [
  "/assets/img/step-discover.svg",
  "/assets/img/step-launch.svg",
  "/assets/img/step-build.svg",
];

const HeroSection = () => (
  <section className="hero">
    <div className="wrap hero-grid">
      <div className="rise">
        <p className="pill">
          <span className="dot" />
          Manchester based · Taking on new projects
        </p>
        <div className="page-title home-title">
          <IconTile icon={pageIcons["/"]} size={26} />
          <h1>
            Websites that win customers.{" "}
            <span className="grad">Software that saves time.</span>
          </h1>
        </div>
        <p className="lead">
          Attract more enquiries with a clear, professional website. Reduce
          repetitive admin with software that fits your workflow. Bring your
          website, email and business systems together with one approachable
          team.
        </p>
        <div className="row">
          <Button to="/services" icon={RocketIcon}>
            See what we offer
          </Button>
          <Button to="/contact" variant="glass" icon={MailIcon}>
            Discuss your project
          </Button>
        </div>
      </div>
      <div className="stage rise d2">
        <img
          src="/assets/img/studio-team.jpg"
          className="studio-art"
          alt="Illustrated office team creating websites and software, with connected mobile, cloud, database and business email services"
          width={1254}
          height={1254}
          fetchPriority="high"
        />
      </div>
    </div>
  </section>
);

const BenefitsStrip = () => (
  <section className="strip" aria-label="Business benefits">
    <div className="wrap chips center">
      {businessBenefits.map((benefit) => (
        <Chip key={benefit}>{benefit}</Chip>
      ))}
    </div>
  </section>
);

const ServiceBenefitCard = ({ benefit, index }) => {
  const Icon = benefit.icon;

  return (
    <article className={`card lift c${index + 1}`}>
      <IconTile icon={Icon} />
      <h3>{benefit.title}</h3>
      <p>{benefit.text}</p>
      <AppLink to="/services" className="more">
        Explore our services
        <ArrowRightIcon size={16} aria-hidden="true" />
      </AppLink>
    </article>
  );
};

const ServiceBenefitsSection = () => (
  <section className="wrap sec">
    <SectionHeading
      title="Everything your digital business needs"
      lead="A clearer path from first impression to everyday operations. Explore the services that support your next step."
    />
    <div className="grid3">
      {serviceBenefits.map((benefit, index) => (
        <ServiceBenefitCard
          key={benefit.title}
          benefit={benefit}
          index={index}
        />
      ))}
    </div>
  </section>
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

const StarterPackageSection = () => (
  <section className="wrap">
    <div className="band">
      <div>
        <p className="pill glass">First-year package</p>
        <h2>
          Your business online from <em>£249</em>
        </h2>
        <PackageTerms />
        <Button to="/contact" variant="light" icon={RocketIcon}>
          Discuss your website
        </Button>
      </div>
      <ul className="ticks">
        {starterPackageFeatures.map((feature) => (
          <li key={feature}>
            <CheckIcon aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const ProcessStepCard = ({ title, description, index }) => (
  <article className={`card step c${index + 1}`}>
    <div className="step-graphic">
      <span className="step-label">
        STEP <strong>{String(index + 1).padStart(2, "0")}</strong>
      </span>
      <img
        className="step-art"
        src={projectStepImages[index]}
        width={144}
        height={104}
        alt=""
      />
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </article>
);

const ProjectProcessSection = () => (
  <section className="wrap sec">
    <SectionHeading
      title="How a project runs"
      lead="Three clear steps, with no jargon and no surprises."
    />
    <div className="grid3">
      {processSteps.map(([title, description], index) => (
        <ProcessStepCard
          key={title}
          title={title}
          description={description}
          index={index}
        />
      ))}
    </div>
  </section>
);

const HomeFaqSection = () => (
  <section className="wrap sec faq-section">
    <SectionHeading
      title="A few questions before we start"
      lead="Clear answers to help you plan your next step."
    />
    <FaqList limit={5} />
    <AppLink to="/faqs" className="more">
      View all FAQs
      <ArrowRightIcon size={18} aria-hidden="true" />
    </AppLink>
  </section>
);

const HomePage = () => (
  <>
    <HeroSection />
    <BenefitsStrip />
    <ServiceBenefitsSection />
    <StarterPackageSection />
    <ProjectProcessSection />
    <HomeFaqSection />
    <ContactCallToAction />
  </>
);

export { HomePage };
