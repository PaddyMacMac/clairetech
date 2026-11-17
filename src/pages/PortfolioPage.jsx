import { portfolioProjects } from "../data/portfolioProjects.jsx";
import { Button, PageHero } from "../components/SiteComponents.jsx";

const PortfolioPage = () => (
  <>
    <PageHero
      tagline="See how the pieces work together."
      title="Ideas made tangible."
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
                width={project.width}
                height={project.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-body">
              <header className="project-header">
                <span className="eyebrow">{project.tag}</span>
                <h2>{project.title}</h2>
              </header>
              <p>{project.solution}</p>
              <footer className="project-footer">
                <span className="tag">Demonstration project</span>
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
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  </>
);

export default PortfolioPage;
