import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { useSEO, BASE_URL } from "../hooks/useSEO";
import { personSchema, websiteSchema } from "../lib/jsonld";
import { AUTHOR_AVATAR, AUTHOR_COLORS, PROJECT_AVATARS } from "../lib/avatars";
import { WRITING_DATA } from "../data/writing";
import { EASE_OUT } from "../lib/motion";
import { useToast } from "../hooks/useToast";
import ThemeToggle from "../components/ThemeToggle";

const EMAIL = "tushalanand4@gmail.com";

const PROJECTS = [
  {
    id: "pulse",
    title: "Pulse",
    desc: "Windows HUD layer.",
    meta: "Tauri · 2026",
    image: "/Pulse-640.webp",
  },
  {
    id: "hunter",
    title: "Hunter",
    desc: "AI browser extension.",
    meta: "Chrome · Ongoing",
    image: "/hunter-640.webp",
  },
  {
    id: "melody",
    title: "Meld",
    desc: "Web music player.",
    meta: "React · 2026",
    image: "/music-640.webp",
  },
];

const EXPERIENCE = [
  {
    company: "Freelance",
    role: "Full-Stack Dev",
    period: "2026 — Now",
    current: true,
  },
  {
    company: "Punjab Agro",
    role: "SWE Intern · Remote",
    period: "Apr — Sep 2026",
  },
  {
    company: "Metacrafters",
    role: "JS & Web3 Intern",
    period: "Jun — Aug 2024",
  },
];

const WRITING = WRITING_DATA.slice(0, 3);

function useIndiaTime() {
  const format = () =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

function StructuredData() {
  useEffect(() => {
    const entries = [
      ["home-person-schema", personSchema()],
      ["home-website-schema", websiteSchema()],
    ] as const;
    entries.forEach(([id, data]) => {
      let script = document.querySelector<HTMLScriptElement>(
        `script[data-seo-id="${id}"]`
      );
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.seoId = id;
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(data);
    });
    return () =>
      entries.forEach(([id]) =>
        document.querySelector(`script[data-seo-id="${id}"]`)?.remove()
      );
  }, []);
  return null;
}

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const { showToast } = useToast();
  const istTime = useIndiaTime();

  useSEO({
    title: "Tushal Anand — Software Engineer",
    description:
      "Software engineer in Mohali, India building React & TypeScript web apps, browser agents, and Pulse for Windows.",
    canonical: `${BASE_URL}/`,
    ogImage: `${BASE_URL}/og.png`,
  });

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      showToast(`Copied ${EMAIL}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Ignore clipboard denial */
    }
  }, [showToast]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key.toLowerCase() === "c" && !window.getSelection()?.toString()) {
        event.preventDefault();
        void copyEmail();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [copyEmail]);

  return (
    <>
      <StructuredData />
      <div className="flex min-h-[100svh] flex-col">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto flex w-full max-w-[740px] flex-1 flex-col justify-center px-5 py-9 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-16"
        >
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="space-y-9 sm:space-y-11"
          >
            {/* Identity and short bio */}
            <header className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="group relative shrink-0">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-[#FA167F]/20 opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-75"
                    />
                    <span className="relative inline-flex overflow-hidden rounded-xl ring-1 ring-black/10 transition-transform duration-300 group-hover:-translate-y-0.5 dark:ring-white/15">
                      <BlocksAvatar
                        avatar={AUTHOR_AVATAR}
                        size={42}
                        shape="auto"
                        colors={AUTHOR_COLORS}
                        motion="auto"
                        embedStyles={false}
                        interactive
                      />
                    </span>
                  </div>
                  <div>
                    <h1 className="font-display text-[17.5px] font-semibold leading-snug tracking-[-0.025em] text-[var(--text)]">
                      Tushal Anand
                    </h1>
                    <p className="text-[13.5px] text-[var(--muted-foreground)]">
                      Software Engineer · Mohali, India
                    </p>
                  </div>
                </div>

                <ThemeToggle className="h-9 w-9 shrink-0 sm:h-8 sm:w-8" />
              </div>

              <p className="max-w-[54ch] text-balance text-[15px] leading-[1.68] text-[var(--muted-foreground)]">
                I build fast, quiet web apps with{" "}
                <span className="text-[var(--text)]">React</span> and{" "}
                <span className="text-[var(--text)]">TypeScript</span>, browser
                agents like{" "}
                <Link
                  to="/project/hunter"
                  className="text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--text)]"
                >
                  Hunter
                </Link>
                , and native Windows tools like{" "}
                <Link
                  to="/project/pulse"
                  className="text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--text)]"
                >
                  Pulse
                </Link>
                .
              </p>

              {/* Grouped inline navigation links */}
              <nav
                aria-label="Primary links"
                className="-ml-2 flex flex-wrap items-center gap-x-1 gap-y-1 text-[13.5px] text-[var(--muted-foreground)] sm:-ml-1.5 sm:gap-y-1.5"
              >
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex min-h-[38px] items-center rounded-md px-2 font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  Email
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  title="Copy email (shortcut: C)"
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  {copied ? (
                    <Check size={12} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy size={12} aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>

                <span aria-hidden="true" className="mx-1.5 hidden text-[var(--border-strong)] sm:inline">
                  /
                </span>

                <Link
                  to="/work"
                  className="inline-flex min-h-[38px] items-center rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  Work
                </Link>
                <Link
                  to="/writing"
                  className="inline-flex min-h-[38px] items-center rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  Writing
                </Link>
                <Link
                  to="/about"
                  className="inline-flex min-h-[38px] items-center rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  About
                </Link>
                <Link
                  to="/resume"
                  className="inline-flex min-h-[38px] items-center rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  Resume
                </Link>

                <span aria-hidden="true" className="mx-1.5 hidden text-[var(--border-strong)] sm:inline">
                  /
                </span>

                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/pandeYtushal"
                  className="inline-flex min-h-[38px] items-center gap-0.5 rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={11} aria-hidden="true" className="text-[var(--subtle)]" />
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/tushal-anand18/"
                  className="inline-flex min-h-[38px] items-center gap-0.5 rounded-md px-2 transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:px-1.5 sm:py-0.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={11} aria-hidden="true" className="text-[var(--subtle)]" />
                </a>
              </nav>
            </header>

            {/* Symmetric three-column index */}
            <div className="grid gap-9 border-t border-[var(--border)] pt-8 sm:grid-cols-3 sm:gap-8 sm:pt-9">
              {/* Projects column */}
              <section aria-labelledby="idx-projects" className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2">
                  <h2
                    id="idx-projects"
                    className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--subtle)]"
                  >
                    Projects
                  </h2>
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-[var(--subtle)] transition-colors hover:text-[var(--text)]"
                  >
                    <span>All 5</span>
                    <ArrowRight size={10} aria-hidden="true" />
                  </Link>
                </div>

                <ul className="group/list space-y-4">
                  {PROJECTS.map((item) => {
                    const isHovered = hoveredProject === item.id;
                    return (
                      <li
                        key={item.id}
                        className="relative transition-opacity duration-200 group-hover/list:opacity-40 hover:!opacity-100"
                      >
                        <Link
                          to={`/project/${item.id}`}
                          onMouseEnter={() => setHoveredProject(item.id)}
                          onMouseLeave={() => setHoveredProject(null)}
                          onFocus={() => setHoveredProject(item.id)}
                          onBlur={() => setHoveredProject(null)}
                          className="group block space-y-0.5 py-0.5 active:opacity-65 sm:py-0"
                        >
                          <div className="flex items-center gap-2">
                            <span className="inline-flex shrink-0 overflow-hidden rounded-[5px] ring-1 ring-black/10 dark:ring-white/20">
                              <BlocksAvatar
                                avatar={PROJECT_AVATARS[item.id]?.id ?? "blocks/mischievous-plot"}
                                size={18}
                                shape="auto"
                                colors={PROJECT_AVATARS[item.id]?.colors ?? ["#FA167F"]}
                                motion="hover"
                                embedStyles={false}
                              />
                            </span>
                            <span className="text-[14px] font-medium tracking-[-0.01em] text-[var(--text)]">
                              {item.title}
                            </span>
                            <ArrowUpRight
                              size={11}
                              aria-hidden="true"
                              className="text-[var(--subtle)] opacity-0 transition-all duration-150 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
                            />
                          </div>
                          <p className="pl-[26px] text-[13px] leading-[1.45] text-[var(--muted-foreground)]">
                            {item.desc}
                          </p>
                          <p className="pl-[26px] font-mono text-[10.5px] tabular-nums text-[var(--subtle)]">
                            {item.meta}
                          </p>
                        </Link>

                        <AnimatePresence>
                          {isHovered && (
                            <m.div
                              aria-hidden="true"
                              initial={{ opacity: 0, y: 6, scale: 0.95, rotate: -1 }}
                              animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.5 }}
                              exit={{ opacity: 0, y: 4, scale: 0.96, rotate: 0 }}
                              transition={{ duration: 0.2, ease: EASE_OUT }}
                              className="pointer-events-none absolute bottom-full left-0 z-30 mb-2 hidden w-48 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.3)] [@media(hover:hover)]:block"
                            >
                              <img
                                src={item.image}
                                width={640}
                                height={360}
                                alt=""
                                className="aspect-[16/10] w-full rounded-[8px] object-cover object-top"
                              />
                            </m.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Experience column */}
              <section aria-labelledby="idx-exp" className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2">
                  <h2
                    id="idx-exp"
                    className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--subtle)]"
                  >
                    Experience
                  </h2>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-[var(--subtle)] transition-colors hover:text-[var(--text)]"
                  >
                    <span>About</span>
                    <ArrowRight size={10} aria-hidden="true" />
                  </Link>
                </div>

                <ul className="group/list space-y-4">
                  {EXPERIENCE.map((item) => (
                    <li
                      key={item.company}
                      className="transition-opacity duration-200 group-hover/list:opacity-40 hover:!opacity-100"
                    >
                      <Link to="/about" className="block space-y-0.5 py-0.5 active:opacity-65 sm:py-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[14px] font-medium tracking-[-0.01em] text-[var(--text)]">
                            <span>{item.company}</span>
                            {item.current && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              />
                            )}
                          </span>
                        </div>
                        <p className="text-[13px] leading-[1.45] text-[var(--muted-foreground)]">
                          {item.role}
                        </p>
                        <p className="font-mono text-[10.5px] tabular-nums text-[var(--subtle)]">
                          {item.period}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Writing column */}
              <section aria-labelledby="idx-writing" className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2">
                  <h2
                    id="idx-writing"
                    className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--subtle)]"
                  >
                    Writing
                  </h2>
                  <Link
                    to="/writing"
                    className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-[var(--subtle)] transition-colors hover:text-[var(--text)]"
                  >
                    <span>All {WRITING_DATA.length}</span>
                    <ArrowRight size={10} aria-hidden="true" />
                  </Link>
                </div>

                <ul className="group/list space-y-4">
                  {WRITING.map((item) => (
                    <li
                      key={item.id}
                      className="transition-opacity duration-200 group-hover/list:opacity-40 hover:!opacity-100"
                    >
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={item.url}
                        className="group block space-y-0.5"
                      >
                        <div className="flex items-center gap-1">
                          <span className="text-[14px] font-medium tracking-[-0.01em] text-[var(--text)]">
                            {item.shortTitle}
                          </span>
                          <ArrowUpRight
                            size={11}
                            aria-hidden="true"
                            className="text-[var(--subtle)] opacity-0 transition-all duration-150 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
                          />
                        </div>
                        <p className="text-[13px] leading-[1.45] text-[var(--muted-foreground)]">
                          {item.shortDesc}
                        </p>
                        <p className="font-mono text-[10.5px] tabular-nums text-[var(--subtle)]">
                          {item.date}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Minimal status footer */}
            <footer className="flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--subtle)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>Available for work</span>
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="font-mono text-[11.5px] transition-colors hover:text-[var(--text)]"
                >
                  {EMAIL}
                </button>
              </div>

              <p className="font-mono text-[11px] tabular-nums">
                Mohali · {istTime} · © {new Date().getFullYear()}
              </p>
            </footer>
          </m.div>
        </main>
      </div>
    </>
  );
}
