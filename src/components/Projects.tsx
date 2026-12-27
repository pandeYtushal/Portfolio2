import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowUpRight, ChevronDown, Code2, ExternalLink } from "lucide-react";
import { PROJECTS_DATA, type Project } from "../data/projects";
import { EASE_OUT, VIEWPORT } from "../lib/motion";
import { PROJECT_AVATARS } from "../lib/avatars";
import { useLenis } from "../hooks/useLenis";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <m.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, delay: index * 0.05, ease: EASE_OUT }}
      className="group row-lift mx-0 flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/40 p-3 sm:-mx-3 sm:flex-row sm:items-center sm:gap-5 sm:border-transparent sm:bg-transparent"
    >
      <Link
        to={`/project/${project.id}`}
        aria-label={`Read ${project.title} case study`}
        className="w-full shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-[0_1px_2px_rgba(20,20,19,0.04)] transition-all duration-200 group-hover:border-[#c8c8c0] sm:w-44"
      >
        <img
          src={project.image}
          srcSet={`${project.image.replace(
            ".webp",
            "-640.webp"
          )} 640w, ${project.image.replace(".webp", "-1200.webp")} 1200w`}
          sizes="(max-width: 640px) 92vw, 176px"
          alt={project.imageAlt ?? project.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <BlocksAvatar
              avatar={PROJECT_AVATARS[project.id]?.id ?? "blocks/mischievous-plot"}
              size={24}
              shape="auto"
              colors={PROJECT_AVATARS[project.id]?.colors ?? ["#FA167F"]}
              motion="hover"
              embedStyles={false}
              className="shrink-0"
            />
            <h3 className="truncate font-display text-[15px] font-semibold tracking-tight text-[var(--text)] transition-transform duration-200 group-hover:translate-x-0.5">
              <Link
                to={`/project/${project.id}`}
                className="hover:underline decoration-[#b9b9b2] underline-offset-4"
              >
                {project.title}
              </Link>
            </h3>
            <span className="shrink-0 font-mono text-[11px] text-[var(--subtle)]">
              {project.timeline}
            </span>
          </div>

          <Link
            to={`/project/${project.id}`}
            aria-label={`${project.title} case study`}
            className="inline-grid h-7 w-7 shrink-0 place-items-center rounded-md border border-transparent text-[var(--subtle)] transition-all duration-200 group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-white group-hover:shadow-[0_2px_6px_-2px_rgba(20,20,19,0.28)]"
          >
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px"
            />
          </Link>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
          {project.description}
        </p>

        <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
          <p className="font-mono text-[11px] text-[var(--subtle)]">
            {project.fullTech.slice(0, 4).join(" · ")}
          </p>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-1.5">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={project.link}
              className="icon-chip min-h-[36px] w-full px-2.5 font-mono text-[11px] sm:min-h-0 sm:w-auto sm:rounded-md sm:border-[var(--border)] sm:bg-none sm:bg-white sm:px-2 sm:py-0.5 sm:text-[10.5px] sm:text-[var(--muted-foreground)] sm:shadow-none"
            >
              <ExternalLink size={11} aria-hidden="true" />
              <span>Live</span>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={project.source}
              className="icon-chip min-h-[36px] w-full px-2.5 font-mono text-[11px] sm:min-h-0 sm:w-auto sm:rounded-md sm:border-[var(--border)] sm:bg-none sm:bg-white sm:px-2 sm:py-0.5 sm:text-[10.5px] sm:text-[var(--muted-foreground)] sm:shadow-none"
            >
              <Code2 size={11} aria-hidden="true" />
              <span>{project.profileLink ? "GitHub" : "Source"}</span>
            </a>
          </div>
        </div>
      </div>
    </m.article>
  );
}

export default function Projects() {
  const [featured, second, ...extraProjects] = PROJECTS_DATA;
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 639px)").matches
      : false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const showExtra = !isMobile || showAllMobile;

  function toggleMobileProjects() {
    if (showAllMobile && sectionRef.current) {
      if (lenis) lenis.scrollTo(sectionRef.current, { offset: -16, duration: 0.55 });
      else sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setShowAllMobile((prev) => !prev);
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="work-title"
      className="py-10 sm:py-12"
    >
      <div className="page-col">
        <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 id="work-title" className="section-heading">
            Selected work
          </h2>
          <span className="font-mono text-[11px] text-[var(--subtle)]">
            {PROJECTS_DATA.length} projects
          </span>
        </div>

        {/* Featured flagship project: Pulse */}
        <m.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="group mb-5 overflow-hidden rounded-2xl border border-[#dcdcda] bg-[var(--bg-subtle)] p-3.5 shadow-[0_6px_20px_-14px_rgba(20,20,19,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#b9b9b2] [@media(hover:hover)]:hover:shadow-[0_16px_36px_-18px_rgba(20,20,19,0.22)]"
        >
          <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
            <Link
              to={`/project/${featured.id}`}
              className="block overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-[0_1px_3px_rgba(20,20,19,0.06)] sm:col-span-6"
            >
              <img
                src={featured.image}
                srcSet="/Pulse-640.webp 640w, /Pulse-1200.webp 1200w"
                sizes="(max-width: 640px) 92vw, 350px"
                alt={featured.imageAlt ?? "Pulse for Windows"}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
              />
            </Link>

            <div className="flex flex-col justify-between gap-3 sm:col-span-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <BlocksAvatar
                    avatar={PROJECT_AVATARS[featured.id]?.id ?? "blocks/bright-eyed"}
                    size={26}
                    shape="auto"
                    colors={PROJECT_AVATARS[featured.id]?.colors ?? ["#18181B"]}
                    motion="hover"
                    embedStyles={false}
                  />
                  <span className="rounded-full border border-[#d4d4cd] bg-white px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text)]">
                    Featured
                  </span>
                  <span className="font-mono text-[11px] text-[var(--subtle)]">
                    {featured.timeline}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text)]">
                  <Link
                    to={`/project/${featured.id}`}
                    className="hover:underline decoration-[#b9b9b2] underline-offset-4"
                  >
                    {featured.title}
                  </Link>
                </h3>

                <p className="text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {featured.description}
                </p>

                <p className="font-mono text-[11px] text-[var(--subtle)]">
                  {featured.fullTech.join(" · ")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:items-center">
                <Link
                  to={`/project/${featured.id}`}
                  className="icon-chip icon-chip-primary col-span-2 min-h-[40px] w-full px-3 text-xs sm:col-span-1 sm:min-h-[34px] sm:w-auto"
                >
                  <span>Case study</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={featured.link}
                  className="icon-chip min-h-[38px] w-full px-2.5 text-xs sm:min-h-[34px] sm:w-auto"
                >
                  <ExternalLink size={12} aria-hidden="true" />
                  <span>Live</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={featured.source}
                  className="icon-chip min-h-[38px] w-full px-2.5 text-xs sm:min-h-[34px] sm:w-auto"
                >
                  <Code2 size={12} aria-hidden="true" />
                  <span>Source</span>
                </a>
              </div>
            </div>
          </div>
        </m.article>

        {/* Remaining projects list */}
        <div id="more-projects" className="grid gap-3 sm:gap-1">
          {second && <ProjectRow project={second} index={0} />}

          <AnimatePresence initial={false}>
            {showExtra && (
              <m.div
                key="extra-projects"
                initial={isMobile ? { opacity: 0, height: 0 } : false}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="overflow-hidden sm:-mx-3 sm:overflow-visible sm:px-3"
              >
                <div className="grid gap-3 pt-0 sm:gap-1 sm:pt-1">
                  {extraProjects.map((project, idx) => (
                    <ProjectRow key={project.id} project={project} index={idx + 1} />
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile-only expand / collapse toggle */}
        {extraProjects.length > 0 && (
          <div className="mt-5 sm:hidden">
            <button
              type="button"
              aria-expanded={showAllMobile}
              aria-controls="more-projects"
              onClick={toggleMobileProjects}
              className="icon-chip flex min-h-[42px] w-full items-center justify-center gap-2 text-[13px]"
            >
              <span>
                {showAllMobile
                  ? "Show less"
                  : `More projects (${extraProjects.length})`}
              </span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showAllMobile ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
