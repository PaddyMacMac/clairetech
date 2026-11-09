import {
  Button,
  Chip,
  ContactCallToAction,
  IconTile,
  PageBanner,
  SectionHeading,
} from "../components/SharedComponents.jsx";
import {
  CheckIcon,
  CloudUploadIcon,
  DatabaseIcon,
  FolderCodeIcon,
  MailIcon,
  MonitorIcon,
  ServerIcon,
} from "../components/Icons.jsx";
import {
  pageIcons,
  technicalCapabilities,
  technologyStack,
} from "../data/siteContent.jsx";

const capabilityIcons = [
  ServerIcon,
  MonitorIcon,
  DatabaseIcon,
  CloudUploadIcon,
];

const CapabilityCard = ({ title, description, index }) => {
  const Icon = capabilityIcons[index];

  return (
    <article className={`card lift c${index + 1}`}>
      <IconTile icon={Icon} />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
};

const AboutPage = () => (
  <>
    <PageBanner
      icon={pageIcons["/about"]}
      title="Hello, we’re ClaireTech"
      lead="A two-person web and software team based in Manchester."
    />
    <section className="wrap split sec-s about">
      <div>
        <p className="body">
          ClaireTech is where we put our experience to work for small
          businesses. We’ll build you a straightforward website, or a proper
          application that fits the way you work, and we’ll explain things in
          plain English along the way.
        </p>
        <p className="body">
          We’re most at home in Java and Spring Boot with React in front, and we
          care about the parts that make software last: clean structure,
          automated tests and repeatable deployments to the cloud.
        </p>
        <div className="row">
          <Button to="/contact" icon={MailIcon}>
            Work with us
          </Button>
          <Button to="/portfolio" variant="outline" icon={FolderCodeIcon}>
            View our portfolio
          </Button>
        </div>
      </div>
      <div className="card panel">
        <h3>What we value</h3>
        <ul className="ticks dark">
          {[
            "Fixed, agreed scope and honest quotes",
            "Code you own, in a repository you control",
            "Security and testing from day one",
            "Support after launch, not just before",
          ].map((value) => (
            <li key={value}>
              <CheckIcon aria-hidden="true" />
              {value}
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="wrap sec">
      <SectionHeading title="Skills" lead="The tools we use day to day." />
      <div className="grid2">
        {technicalCapabilities.map(([title, description], index) => (
          <CapabilityCard
            key={title}
            title={title}
            description={description}
            index={index}
          />
        ))}
      </div>
      <div className="chips center">
        {technologyStack.map((technology) => (
          <Chip key={technology}>{technology}</Chip>
        ))}
      </div>
    </section>
    <ContactCallToAction />
  </>
);

export { AboutPage };
