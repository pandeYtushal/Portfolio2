import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Footer from "../components/Footer";
import { PROJECTS_DATA, type Project } from "../data/projects";
import { PROJECT_AVATARS } from "../lib/avatars";
import { EASE_OUT, SPRINGS } from "../lib/motion";
import { BASE_URL, useSEO } from "../hooks/useSEO";

type FilterId = "all" | "desktop" | "ai" | "web";

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: "all", label: "All" },
  { id: "desktop", label: "Desktop" },
  { id: "ai", label: "AI Agents" },
  { id: "web", label: "Web" },
];

const PROJECT_CATEGORY: Record<string, Exclude<FilterId, "all">> = {
  pulse: "desktop",
  hunter: "ai",
  melody: "web",
  astronomical: "web",
  civic: "web",
};

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: EASE_OUT }}
      className="group flex flex-col gap-4"
    >
      {/* Project preview image */}
      <Link
        to={`/project/${project.id}`}
        aria-label={`Read ${project.title} case study`}
        className="block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] transition-colors duration-300 group-hover:border-[var(--border-strong)]"
      >
        <img
          src={project.image}
          srcSet={`${project.image.replace(".webp", "-640.webp")} 640w, ${project.image.replace(".webp", "-1200.webp")} 1200w`}
          width={640}
          height={360}
          sizes="(max-width: 768px) 94vw, 520px"
          alt={project.imageAlt ?? project.title}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] dark:brightness-[0.92] dark:group-hover:brightness-100"
        />
      </Link>

      {/* Project details */}
      <div className="flex flex-1 flex-col justify-between gap-3 px-0.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/20">
                <BlocksAvatar
                  avatar={PROJECT_AVATARS[project.id]?.id ?? "blocks/mischievous-plot"}
                  size={20}
                  shape="auto"
                  colors={PROJECT_AVATARS[project.id]?.colors ?? ["#FA167F"]}
                  motion="hover"
                  embedStyles={false}
                />
              </span>
              <h2 className="truncate font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--text)]">
                <Link
                  to={`/project/${project.id}`}
                  className="hover:underline decoration-[var(--border-hover)] underline-offset-4"
                >
                  {project.title}
                </Link>
              </h2>
            </div>

            <span className="shrink-0 font-mono text-[11px] text-[var(--subtle)]">
              {project.timeline}
            </span>
          </div>

          <p className="max-w-[54ch] text-[13.5px] leading-[1.58] text-[var(--muted-foreground)]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-[var(--border)] pt-2.5 text-[12px] sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <span className="truncate font-mono text-[11px] text-[var(--subtle)]">
            {project.fullTech.slice(0, 3).join(" · ")}
          </span>

          <div className="flex w-full shrink-0 items-center justify-between gap-3 sm:w-auto sm:justify-end">
            <div className="flex items-center gap-4 sm:gap-3">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.link}
                className="inline-flex min-h-[38px] items-center gap-1 font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--text)] active:text-[var(--text)] sm:min-h-0"
              >
                <span>Live</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.source}
                className="inline-flex min-h-[38px] items-center gap-1 font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--text)] active:text-[var(--text)] sm:min-h-0"
              >
                <span>{project.profileLink ? "GitHub" : "Source"}</span>
              </a>
            </div>
            <Link
              to={`/project/${project.id}`}
              className="inline-flex min-h-[38px] items-center gap-1 font-medium text-[var(--text)] transition-opacity hover:opacity-70 active:opacity-60 sm:min-h-0"
            >
              <span>Notes</span>
              <ArrowRight
                size={12}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </m.article>
  );
}

export default function WorkPage() {
  const [filter, setFilter] = useState<FilterId>("all");

  useSEO({
    title: "Work — Tushal Anand",
    description:
      "All software engineering projects by Tushal Anand: Pulse for Windows, Hunter browser agent, Melody Premium, Astronomical, and Smart Civic Platform.",
    canonical: `${BASE_URL}/work`,
    ogImage: `${BASE_URL}/og.png`,
  });

  const visibleProjects =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => PROJECT_CATEGORY[p.id] === filter);

  return (
    <>
      <Navbar />
      <PageHeader />

      <main id="main-content" tabIndex={-1} className="pt-6 pb-14 sm:pt-12 sm:pb-24">
        <div className="page-col">
          {/* Page title and filters */}
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:pb-6">
            <div className="space-y-2">
              <p className="section-eyebrow">
                Archive · {PROJECTS_DATA.length} projects
              </p>
              <h1 className="font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-[var(--text)] sm:text-[2.75rem]">
                Selected work
              </h1>
              <p className="max-w-[54ch] text-[15px] text-[var(--muted-foreground)]">
                Desktop tools, browser agents, and full-stack web apps built with React, TypeScript, and Rust.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by type"
              className="no-scrollbar flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1 sm:w-fit sm:gap-1 sm:overflow-visible"
            >
              {FILTERS.map((item) => {
                const selected = filter === item.id;
                const count =
                  item.id === "all"
                    ? PROJECTS_DATA.length
                    : PROJECTS_DATA.filter((p) => PROJECT_CATEGORY[p.id] === item.id).length;

                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setFilter(item.id)}
                    className={`relative flex-1 min-h-[34px] shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-200 sm:flex-none sm:px-3.5 sm:text-[12.5px] ${
                      selected
                        ? "text-[var(--bg)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--text)]"
                    }`}
                  >
                    {selected && (
                      <m.span
                        layoutId="work-filter-pill"
                        transition={SPRINGS.ui}
                        className="absolute inset-0 rounded-full bg-[var(--text)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.28)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                      <span>{item.label}</span>
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          selected ? "opacity-75" : "text-[var(--subtle)]"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered project grid */}
          <div className="grid gap-x-8 gap-y-10 sm:gap-y-12 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <ProjectEntry key={project.id} project={project} index={index} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
