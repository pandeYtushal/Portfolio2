import { Link } from "react-router-dom";
import { PROJECTS_DATA } from "../data/projects";
import "./SelectedWork.css";

export default function Projects() {
  const [featured, ...projects] = PROJECTS_DATA;
  return (
    <section id="projects" className="selected-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <Link target="_blank" rel="noopener noreferrer" className="work-plate" to={`/project/${featured.id}`}>
        <div className="plate-copy">
          <small>Windows desktop</small>
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
          <span>Read case study →</span>
        </div>
        <div className="plate-image">
          <img src={featured.image} srcSet="/Pulse-640.webp 640w, /Pulse-1200.webp 1200w" sizes="(max-width: 760px) 85vw, 56vw" alt="Pulse for Windows" loading="lazy" />
        </div>
      </Link>
      <div className="work-directory">
        {projects.map(project => (
          <Link target="_blank" rel="noopener noreferrer" key={project.id} to={`/project/${project.id}`} className="work-entry">
            {project.id === "civic" ? (
              <span className="entry-flow" aria-hidden="true">Submitted → In review → Resolved</span>
            ) : (
              <img src={project.image} srcSet={`${project.image.replace(".webp", "-640.webp")} 640w, ${project.image.replace(".webp", "-1200.webp")} 1200w`} sizes="(max-width: 760px) 90vw, 44vw" alt="" loading="lazy" />
            )}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="entry-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
