import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Code2 } from "lucide-react";

import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Footer from "../components/Footer";
import { PROJECTS_DATA, Project } from "../data/projects";
import { useSEO, BASE_URL } from "../hooks/useSEO";
import { softwareApplicationSchema, breadcrumbSchema } from "../lib/jsonld";
import { EASE_OUT } from "../lib/motion";
import { PROJECT_AVATARS } from "../lib/avatars";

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

    const entries = [
      [appId, appSchema],
      [bcId, bcSchema],
    ] as const;

    entries.forEach(([id, schema]) => {
      let el = document.querySelector<HTMLScriptElement>(
        `script[data-seo-id="${id}"]`
      );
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
  const prevProject =
    currentIndex > 0
      ? PROJECTS_DATA[currentIndex - 1]
      : PROJECTS_DATA[totalProjects - 1];
  const nextProject =
    currentIndex < totalProjects - 1
      ? PROJECTS_DATA[currentIndex + 1]
      : PROJECTS_DATA[0];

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

  if (!project) {
    return (
      <>
        <Navbar />
        <main
          id="main-content"
          tabIndex={-1}
          className="page-col flex min-h-[70svh] flex-col items-start justify-center gap-5 py-20"
        >
          <h1 className="font-display text-2xl font-semibold">Project not found</h1>
          <Link to="/work" className="icon-chip icon-chip-primary">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to work</span>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const imageBase = project.image.replace(/\.webp$/, "");
  const imageWidth = project.id === "pulse" ? 1600 : 1440;

  return (
    <>
      <ProjectStructuredData project={project} />
      <Navbar />
      <PageHeader backTo="/work" backLabel="All work" narrow />
      <main id="main-content" tabIndex={-1} className="pt-6 pb-14 sm:pt-10 sm:pb-20">
        <div className="page-narrow space-y-7 sm:space-y-8">
          <m.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="space-y-4"
          >

            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex shrink-0 overflow-hidden rounded-[8px] ring-1 ring-black/5 dark:ring-white/20">
                  <BlocksAvatar
                    avatar={PROJECT_AVATARS[project.id]?.id ?? "blocks/mischievous-plot"}
                    size={40}
                    shape="auto"
                    colors={PROJECT_AVATARS[project.id]?.colors ?? ["#FA167F"]}
                    motion="auto"
                    embedStyles={false}
                    interactive
                  />
                </span>
                <div className="min-w-0">
                  <h1 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
                    {project.title}
                  </h1>
                  <p className="font-mono text-[11.5px] text-[var(--subtle)] sm:text-xs">
                    {project.timeline} · {project.status}
                  </p>
                </div>
              </div>
              <p className="max-w-[60ch] text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:items-center">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.link}
                className="icon-chip icon-chip-primary min-h-[42px] w-full sm:min-h-[36px] sm:w-auto"
              >
                <span>Live project</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.source}
                className="icon-chip min-h-[42px] w-full sm:min-h-[36px] sm:w-auto"
              >
                <Code2 size={14} aria-hidden="true" />
                <span>{project.profileLink ? "GitHub" : "Source"}</span>
              </a>
            </div>
          </m.header>

          <figure className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]">
            <img
              src={project.image}
              srcSet={`${imageBase}-640.webp 640w, ${imageBase}-1200.webp 1200w, ${project.image} ${imageWidth}w`}
              sizes="(max-width: 780px) 92vw, 732px"
              width={imageWidth}
              height={(imageWidth * 9) / 16}
              alt={project.imageAlt ?? project.title}
              className="aspect-video w-full object-cover"
            />
            <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-xs text-[var(--muted-foreground)]">
              {project.visualCaption}
            </figcaption>
          </figure>

          <div className="grid gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
            <section className="space-y-1.5">
              <h2 className="section-heading">Problem</h2>
              <p className="text-[14px] leading-relaxed text-[var(--muted-foreground)]">
                {project.problemStatement}
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="section-heading">Engineering choice</h2>
              <p className="text-[14px] leading-relaxed text-[var(--muted-foreground)]">
                {project.engineeringDecisions}
              </p>
            </section>
          </div>

          <section className="space-y-1.5 border-t border-[var(--border)] pt-6">
            <h2 className="section-heading">What I built</h2>
            <p className="max-w-[65ch] text-[14px] leading-relaxed text-[var(--muted-foreground)]">
              {project.solution}
            </p>
          </section>

          <details
            key={project.id}
            open
            className="group rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-[var(--text)]">
              <span>Implementation notes</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="text-[var(--subtle)] transition-transform group-open:rotate-180"
              />
            </summary>

            <div className="mt-5 grid gap-6 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
              <div className="space-y-4">
                <section>
                  <h3 className="text-xs font-semibold text-[var(--text)]">
                    Implementation
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {project.whatIBuilt.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-xs font-semibold text-[var(--text)]">
                    Challenge
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {project.challenges}
                  </p>
                </section>
              </div>

              <div className="space-y-4">
                <section>
                  <h3 className="text-xs font-semibold text-[var(--text)]">
                    Architecture
                  </h3>
                  <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {project.architectureSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </section>

                <section>
                  <h3 className="text-xs font-semibold text-[var(--text)]">
                    Facts
                  </h3>
                  <dl className="mt-1.5 divide-y divide-[var(--border)]">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-baseline justify-between py-1.5 text-[13px]"
                      >
                        <dt className="text-[var(--muted-foreground)]">{metric.label}</dt>
                        <dd className="font-mono text-xs text-[var(--text)]">
                          {metric.val}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
              {project.fullTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </details>

          <nav
            aria-label="More case studies"
            className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5 text-sm"
          >
            <Link
              to={`/project/${prevProject.id}`}
              className="group flex min-w-0 flex-col gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-3 transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--subtle)]">
                <ArrowLeft size={11} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
                <span>Previous</span>
              </span>
              <span className="truncate font-display text-[13.5px] font-medium text-[var(--text)]">
                {prevProject.title}
              </span>
            </Link>
            <Link
              to={`/project/${nextProject.id}`}
              className="group flex min-w-0 flex-col items-end gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-3 text-right transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--subtle)]">
                <span>Next</span>
                <ArrowRight size={11} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="truncate font-display text-[13.5px] font-medium text-[var(--text)]">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProjectPage;
