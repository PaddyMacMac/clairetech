import {
  Chip,
  ContactCallToAction,
  PageBanner,
} from "../components/SharedComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { pageIcons } from "../data/siteContent.jsx";
import { portfolioProjects } from "../data/portfolioProjects.jsx";

const projectOutcomes = (project) => [
  ["Problem", project.problem],
  ["Solution", project.solution],
  ["Benefit", project.benefit],
];

const ProjectLink = ({ project }) => {
  const isInternalLink = project.demo === "/";
  const linkLabel = isInternalLink
    ? "Explore the working website"
    : "Try the working demo";

  if (isInternalLink) {
    return (
      <AppLink to={project.demo} className="btn btn-outline project-demo">
        {linkLabel}
      </AppLink>
    );
  }

  return (
    <a
      href={project.demo}
      className="btn btn-outline project-demo"
      target="_blank"
      rel="noopener noreferrer"
    >
      {linkLabel}
    </a>
  );
};

const ProjectCard = ({ project }) => (
  <article className="card project-card">
    <figure>
      <img
        src={project.image}
        alt={`${project.title} interface preview`}
        width={640}
        height={400}
        loading="lazy"
      />
      <figcaption>{project.caption}</figcaption>
    </figure>
    <p className="pill tag">{project.tag}</p>
    <h2>{project.title}</h2>
    <dl className="project-outcomes">
      {projectOutcomes(project).map(([label, description]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{description}</dd>
        </div>
      ))}
    </dl>
    <ProjectLink project={project} />
    <div className="chips">
      {project.technology.map((technology) => (
        <Chip key={technology}>{technology}</Chip>
      ))}
    </div>
    <AppLink to="/contact" className="more">
      Discuss something similar
      <ArrowRightIcon size={18} aria-hidden="true" />
    </AppLink>
  </article>
);

const PortfolioPage = () => (
  <>
    <PageBanner
      icon={pageIcons["/portfolio"]}
      title="Ideas made tangible"
      lead="Explore working examples with real screenshots and live demo links. Each explains the problem, solution and benefit. Portfolio demos use sample data and are not client case studies."
    />
    <section className="wrap sec-s project-grid">
      {portfolioProjects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </section>
    <ContactCallToAction />
  </>
);

export { PortfolioPage };
