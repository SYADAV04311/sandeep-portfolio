import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "../data/portfolio";
import SectionAtmosphere from "./SectionAtmosphere";

const ProjectsSection = () => (
  <section className="section animated-section projects-section" id="projects">
    <SectionAtmosphere variant="projects" />
    <div className="section-label">04 / SELECTED WORK</div>
    <div className="section-heading">
      <h2>
        Things I've <span>built.</span>
      </h2>
      <p className="section-intro">
        A selection of products and platforms I've helped bring to life.
      </p>
    </div>
    <div className="projects-grid">
      {projects.map((project) => (
        <article
          className={
            project.featured ? "project-card featured" : "project-card"
          }
          key={project.n}
        >
          <div className="project-top">
            <span className="project-number">PROJECT / {project.n}</span>
            <span className="project-icon">
              <Code2 size={19} />
            </span>
          </div>
          <div className="project-type">{project.type}</div>
          <h3>{project.title}</h3>
          <p>{project.desc}</p>
          <div className="project-tags">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {(project.url || project.repo) && (
            <div className="project-links">
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={15} />
                </a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
