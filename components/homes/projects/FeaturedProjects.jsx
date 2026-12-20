import { Projects } from "@/data/projects";
import Link from "next/link";
import SectionTitle from "../common/SectionTitle";

export default function FeaturedProjects() {
  return (
    <div className="pf-featured mb-50">
      <div className="pf-featured-head">
        <SectionTitle icon="fa-light fa-laptop-code" className="mb-0">
          Featured Projects
        </SectionTitle>
        <Link href="/resume" className="pf-text-link">
          Full resume <i className="fa-regular fa-arrow-right"></i>
        </Link>
      </div>
      <div className="row g-4">
        {Projects.map((project) => (
          <div key={project.id} className="col-xl-4 col-md-6">
            <div className={`mt-card-item pf-project-card ${project.bgClass}`}>
              <span className="card-subtitle">{project.stack}</span>
              <h6 className="card-title">{project.title}</h6>
              <p className="pf-project-text">{project.points[0]}</p>
              <div className="pf-project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <i className="fa-brands fa-github"></i> GitHub
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <i className="fa-regular fa-arrow-up-right-from-square"></i> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
