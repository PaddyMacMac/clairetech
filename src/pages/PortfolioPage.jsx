import { portfolioProjects } from "../data/portfolioProjects.jsx";
import { Button, CTA, PageHero } from "../components/SiteComponents.jsx";

const PortfolioPage = () => (
  <>
    <PageHero
      label="SELECTED DEMONSTRATIONS"
      title={
        <>
          Ideas made <em>tangible.</em>
        </>
      }
      text="Examples of interfaces and integration patterns. These are demonstration projects, not client case studies or claims of commercial results."
    />
    <section className="section">
      <div className="container portfolio-grid">
        {portfolioProjects.map((project) => (
          <article className="card project" key={project.title}>
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.title} demonstration interface`}
                loading="lazy"
              />
            </div>
            <div className="project-body">
              <span className="eyebrow">{project.tag}</span>
              <h2>{project.title}</h2>
              <p>{project.solution}</p>
              <span className="tag">Demonstration project</span>
              <div className="project-actions">
              {project.demo &&
                (project.demo.startsWith("/") ? (
                  <Button to={project.demo} light>
                    Explore this website
                  </Button>
                ) : (
                  <Button href={project.demo} light>
                    Open external demo
                  </Button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
    <CTA />
  </>
);

export default PortfolioPage;
