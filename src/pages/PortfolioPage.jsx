import {
  Chip,
  ContactCallToAction,
  PageBanner,
} from "../components/SharedComponents.jsx";
import { AppLink } from "../routing/Router.jsx";
import { ArrowRightIcon } from "../components/Icons.jsx";
import { pageIcons } from "../data/siteContent.jsx";

const projects = [
  {
    tag: "Sample project",
    title: "SWAPI Explorer",
    image: "/assets/img/project-swapi.png",
    demo: "https://paddymacmac.github.io/swapi-explorer/",
    caption: "Screenshot of the working demo · sample project",
    problem:
      "Make a large set of connected API records easy to browse and understand.",
    solution:
      "An interactive explorer with resource tabs, a jump-to selector and detailed views for characters, films, planets and starships.",
    benefit:
      "Shows how a clear interface can turn external data into information people can explore without technical knowledge.",
    technology: [
      "API integration",
      "Interactive data explorer",
      "GitHub Pages",
    ],
  },
  {
    tag: "Interactive portfolio demo",
    title: "Support request portal",
    image: "/assets/img/project-tickets.png",
    demo: "https://calm-cliff-05a01740f.3.azurestaticapps.net/demo",
    caption: "Screenshot of the engineer view · fictional sample tickets",
    problem:
      "Support requests scattered across messages make priorities, ownership and response times hard to track.",
    solution:
      "Client and engineer demo views bring request logging, a shared queue, status changes and reply deadlines into one interface.",
    benefit:
      "Demonstrates how teams can prioritise requests, see what needs attention and keep customers informed.",
    technology: [
      "Client and engineer views",
      "Browser-only sample data",
      "Azure Static Web Apps",
    ],
  },
  {
    tag: "This website",
    title: "ClaireTech.uk",
    image: "/assets/img/project-website.png",
    demo: "/",
    caption: "Screenshot of this website · working website",
    problem:
      "Explain a broad technical offer clearly to business owners on every screen.",
    solution:
      "A responsive React SPA with shared components, clear service descriptions and a focused enquiry journey.",
    benefit:
      "A consistent experience across devices, with lightweight static assets and straightforward hosting.",
    technology: ["React SPA", "Responsive design", "cPanel hosting"],
  },
];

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
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </section>
    <ContactCallToAction />
  </>
);

export { PortfolioPage };
