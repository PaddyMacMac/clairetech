import {
  Button,
  Chip,
  IconTile,
  FaqList,
  SectionHeading,
} from "../components/SharedComponents.jsx";
import { ContactSection } from "../components/ContactSection.jsx";
import { AppLink } from "../routing/Router.jsx";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  RocketIcon,
} from "../components/Icons.jsx";
import { portfolioProjects } from "../data/portfolioProjects.jsx";
import {
  pageIcons,
  processSteps,
  services,
} from "../data/siteContent.jsx";
import { WebsitePackages } from "../components/WebsitePackages.jsx";

const businessBenefits = [
  "Attract enquiries",
  "Reduce admin",
  "Connect your systems",
];

const projectStepImages = [
  "/assets/img/step-discover.svg",
  "/assets/img/step-launch.svg",
  "/assets/img/step-build.svg",
];

const HeroSection = () => (
  <section
    className="hero section-anchor"
    id="home"
    tabIndex="-1"
    aria-label="Home"
  >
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

const ServicePreviewCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <article className={`card lift c${(index % 3) + 1}`}>
      <IconTile icon={Icon} />
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <AppLink to="/services" className="more">
        See service details
        <ArrowRightIcon size={16} aria-hidden="true" />
      </AppLink>
    </article>
  );
};

const ServicesSection = () => (
  <section
    className="wrap sec section-anchor"
    id="services"
    tabIndex="-1"
    aria-labelledby="services-heading"
  >
    <SectionHeading
      id="services-heading"
      title="Everything your digital business needs"
      lead="From a clearer website to software that fits your workflow, explore the ways we can help."
    />
    <div className="grid3">
      {services.map((service, index) => (
        <ServicePreviewCard key={service.id} service={service} index={index} />
      ))}
    </div>
  </section>
);

const PortfolioSection = () => (
  <section
    className="wrap sec section-anchor"
    id="portfolio"
    tabIndex="-1"
    aria-labelledby="portfolio-heading"
  >
    <SectionHeading
      id="portfolio-heading"
      title="Selected work"
      lead="Try working examples and see how a practical idea becomes a useful digital experience. These are sample projects, not client case studies."
    />
    <div className="grid3 project-preview-grid">
      {portfolioProjects.map((project) => (
        <article className="card project-preview" key={project.title}>
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            width={640}
            height={400}
            loading="lazy"
          />
          <p className="pill tag">{project.tag}</p>
          <h3>{project.title}</h3>
          <p>{project.solution}</p>
          <AppLink to="/portfolio" className="more">
            See project details
            <ArrowRightIcon size={16} aria-hidden="true" />
          </AppLink>
        </article>
      ))}
    </div>
    <AppLink to="/portfolio" className="more">
      View the full portfolio
      <ArrowRightIcon size={18} aria-hidden="true" />
    </AppLink>
  </section>
);

const AboutSection = () => (
  <section
    className="wrap sec section-anchor"
    id="about"
    tabIndex="-1"
    aria-labelledby="about-heading"
  >
    <SectionHeading
      id="about-heading"
      title="A small team, working alongside you"
      lead="ClaireTech is a two-person web and software team based in Manchester, working with businesses across the UK."
    />
    <div className="split home-about">
      <div>
        <p className="body">
          We build straightforward websites and applications that fit the way
          your business works. We explain the options in plain English, agree
          the scope before starting, and keep you involved as the work takes
          shape.
        </p>
        <AppLink to="/about" className="more">
          Meet ClaireTech and see our skills
          <ArrowRightIcon size={18} aria-hidden="true" />
        </AppLink>
      </div>
      <div className="card panel">
        <h3>What you can expect</h3>
        <ul className="ticks dark">
          {[
            "Clear scope and honest quotes",
            "Code you own, in a repository you control",
            "Testing and security considered from the start",
            "Support options after launch",
          ].map((value) => (
            <li key={value}>
              <CheckIcon aria-hidden="true" />
              {value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

const StarterPackageSection = () => (
  <section
    className="wrap section-anchor"
    id="starter-package"
    tabIndex="-1"
    aria-label="Website packages"
  >
    <WebsitePackages />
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
  <section
    className="wrap sec section-anchor"
    id="process"
    tabIndex="-1"
    aria-labelledby="process-heading"
  >
    <SectionHeading
      id="process-heading"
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
  <section
    className="wrap sec faq-section section-anchor"
    id="faqs"
    tabIndex="-1"
    aria-labelledby="faqs-heading"
  >
    <SectionHeading
      id="faqs-heading"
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

const HomeContactSection = () => (
  <section
    className="wrap sec-s section-anchor home-contact"
    id="contact"
    tabIndex="-1"
    aria-labelledby="contact-heading"
  >
    <SectionHeading
      id="contact-heading"
      title="Tell us what you’re planning"
      lead="Share a little about your business and what you need. We’ll reply with sensible next steps and a no-obligation quote."
    />
    <div className="split">
      <ContactSection />
    </div>
  </section>
);

const HomePage = () => (
  <>
    <HeroSection />
    <BenefitsStrip />
    <ServicesSection />
    <PortfolioSection />
    <AboutSection />
    <StarterPackageSection />
    <ProjectProcessSection />
    <HomeFaqSection />
    <HomeContactSection />
  </>
);

export { HomePage };
