import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { PROJECTS_DATA, Project } from "../data/projects";
import { useSEO, BASE_URL } from "../hooks/useSEO";
import { softwareApplicationSchema, breadcrumbSchema } from "../lib/jsonld";

import Footer from "../components/Footer";

function ProjectStructuredData({ project }: { project: Project }) {
  useEffect(() => {
    const appId = `project-app-${project.id}`;
    const bcId = `project-bc-${project.id}`;

    const appSchema = softwareApplicationSchema({
      title: project.title,
      description: project.description,
      url: `${BASE_URL}/project/${project.id}`,
      image: project.image,
      tech: project.fullTech,
      platform: project.id === "pulse" ? "Windows" : "Web",
      link: project.link,
      source: project.profileLink ? undefined : project.source,
    });
    const bcSchema = breadcrumbSchema(project.title, project.id);

    const entries = [[appId, appSchema], [bcId, bcSchema]] as const;
    entries.forEach(([id, schema]) => {
      let el = document.querySelector<HTMLScriptElement>(`script[data-seo-id="${id}"]`);
      if (!el) {
        el = document.createElement("script");
        el.type = "application/ld+json";
        el.dataset.seoId = id;
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(schema);
    });

    return () => {
      [appId, bcId].forEach((id) => {
        document.querySelector(`script[data-seo-id="${id}"]`)?.remove();
      });
    };
  }, [project]);

  return null;
}

export const ProjectPage = () => {
  const { id } = useParams<{ id: string }>();

  const project = PROJECTS_DATA.find((p) => p.id === id);

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === id);
  const totalProjects = PROJECTS_DATA.length;
  const prevProject = currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : PROJECTS_DATA[totalProjects - 1];
  const nextProject = currentIndex < totalProjects - 1 ? PROJECTS_DATA[currentIndex + 1] : PROJECTS_DATA[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useSEO(
    project
      ? {
          title: `${project.title} — Systems & Architecture Case Study | Tushal Anand`,
          description: project.description,
          canonical: `${BASE_URL}/project/${project.id}`,
          ogImage: `${BASE_URL}${project.image}`,
          ogType: "article",
          imageAlt: project.imageAlt ?? project.title,
        }
      : {
          title: "Project Not Found | Tushal Anand",
          description: "The requested project could not be found.",
          canonical: `${BASE_URL}/project/${id ?? "unknown"}`,
          noindex: true,
        }
  );

  if (!project) return <main className="quiet-section"><h1>Project not found</h1><Link target="_blank" rel="noopener noreferrer" to="/#projects">Back to work</Link></main>;

  const imageBase = project.image.replace(/\.webp$/, "");
  const imageWidth = project.id === "pulse" ? 1600 : 1440;

  return <><ProjectStructuredData project={project} /><Navbar />
    <main className="quiet-section study" id="main-content" tabIndex={-1}>
      <header className="study-intro">
        <Link target="_blank" rel="noopener noreferrer" to="/#projects">← Selected work</Link>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="study-overview">
        <figure>
          {project.id === "civic" ? (
            <div className="civic-steps">Submitted → In review → Resolved</div>
          ) : (
            <img src={project.image}
              srcSet={`${imageBase}-640.webp 640w, ${imageBase}-1200.webp 1200w, ${project.image} ${imageWidth}w`}
              sizes="(min-width: 1600px) 860px, (min-width: 900px) 54vw, 90vw"
              width={imageWidth} height={imageWidth * 9 / 16} alt={project.imageAlt} />
          )}
          <figcaption>{project.visualCaption}</figcaption>
        </figure>
        <section><h2>The problem</h2><p>{project.problemStatement}</p></section>
        <section><h2>Engineering choice</h2><p>{project.engineeringDecisions}</p></section>
      </div>
      <section className="case-note"><h2>What I built</h2><p>{project.solution}</p></section>
      <details key={project.id} className="study-notes">
        <summary>Implementation notes</summary>
        <div className="notes-layout">
          <div>
            <section>
              <h3>Implementation</h3>
              <ul>{project.whatIBuilt.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
            <section><h3>Challenge</h3><p>{project.challenges}</p></section>
            <section><h3>Next steps</h3><p>{project.futureImprovements}</p></section>
          </div>
          <div>
            <section>
              <h3>Architecture</h3>
              <ol>{project.architectureSteps.map(step => <li key={step}>{step}</li>)}</ol>
            </section>
            <section><h3>Technology</h3><p>{project.fullTech.join(", ")}</p></section>
            <section>
              <h3>Project facts</h3>
              <dl>{project.metrics.map(metric => (
                <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.val}</dd></div>
              ))}</dl>
            </section>
          </div>
        </div>
      </details>
      <div className="study-links study-actions">
        <a target="_blank" rel="noopener noreferrer" className="study-live" href={project.link}>Live project ↗</a>
        <a target="_blank" rel="noopener noreferrer" href={project.source}>{project.profileLink ? "GitHub profile" : "Source"} ↗</a>
      </div>
      <nav className="study-links study-pagination" aria-label="More case studies">
        <Link target="_blank" rel="noopener noreferrer" to={"/project/" + prevProject.id} aria-label={`Previous project: ${prevProject.title}`}>← {prevProject.title}</Link>
        <Link target="_blank" rel="noopener noreferrer" to={"/project/" + nextProject.id} aria-label={`Next project: ${nextProject.title}`}>{nextProject.title} →</Link>
      </nav>
    </main><Footer /></>;
};
export default ProjectPage;
