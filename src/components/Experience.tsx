import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronDown } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  current?: boolean;
  summary: string;
  points?: string[];
  tags: string[];
}

const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer",
    type: "Self-employed",
    period: "Aug 2026 — Present",
    current: true,
    summary:
      "Built the Private Practice & Patient Care Portal — separate patient and physician workspaces connected to consultation scheduling and medical record tracking.",
    tags: ["React", "TypeScript", "Full-stack"],
  },
  {
    id: "punjab-agro",
    company: "Punjab Agro Center",
    role: "Software Development Intern",
    type: "Remote",
    period: "Apr — Sep 2026",
    summary:
      "Developed and maintained the company’s official business website across desktop and mobile, shipping responsive UI components and content updates.",
    points: [
      "Implemented responsive UI components, functionality updates, and content management.",
      "Collaborated with business management to translate requirements into shipped features.",
      "Handled ongoing testing, debugging, and maintenance.",
    ],
    tags: ["Responsive UI", "Content Management", "Testing"],
  },
  {
    id: "metacrafters",
    company: "Metacrafters",
    role: "JavaScript & Web3 Intern",
    type: "Internship",
    period: "Jun — Aug 2024",
    summary:
      "Deployed smart contracts and built web interfaces that read and write on-chain state.",
    tags: ["Solidity", "EVM", "Web3.js", "Ethers.js"],
  },
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function toggleRow(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-10 sm:py-12"
    >
      <div className="page-col">
        <div className="mb-2 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2
            id="experience-title"
            className="section-heading flex items-baseline gap-2.5"
          >
            <span className="section-index">02</span>
            <span>Experience</span>
          </h2>
          <span className="font-mono text-[11px] text-[var(--subtle)]">
            {EXPERIENCE.length} roles
          </span>
        </div>

        <ol className="divide-y divide-[var(--border)]">
          {EXPERIENCE.map((item, index) => {
            const hasPoints = Boolean(item.points?.length);
            const isOpen = expandedId === item.id;

            return (
              <m.li
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: EASE_OUT,
                }}
                className="group relative py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:pointer-events-none before:absolute before:-inset-x-3 before:inset-y-1 before:-z-10 before:rounded-lg before:bg-transparent before:transition-colors before:duration-300 hover:before:bg-[var(--bg-subtle)]/80 dark:hover:before:bg-white/[0.028]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 bottom-4 -left-3 w-[2px] origin-center scale-y-0 rounded-full bg-[var(--text)] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-hover:opacity-100"
                />

                <div className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  {/* Left ledger column: date & engagement type */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 sm:flex-col sm:items-start sm:gap-1 sm:pt-0.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] tabular-nums text-[var(--muted-foreground)]">
                      {item.current && (
                        <span
                          className="relative flex h-1.5 w-1.5 shrink-0"
                          aria-hidden="true"
                        >
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                      )}
                      <span>{item.period}</span>
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--subtle)]">
                      {item.type}
                    </span>
                  </div>

                  {/* Right content column */}
                  <div className="min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--text)]">
                          {item.company}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="text-[var(--subtle)]"
                        >
                          /
                        </span>
                        <span className="text-[13.5px] text-[var(--muted-foreground)]">
                          {item.role}
                        </span>
                      </div>

                      {hasPoints && (
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`exp-details-${item.id}`}
                          onClick={() => toggleRow(item.id)}
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--subtle)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] dark:hover:bg-white/[0.06]"
                        >
                          <span>{isOpen ? "Less" : "Highlights"}</span>
                          <ChevronDown
                            size={12}
                            aria-hidden="true"
                            className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <p className="max-w-[58ch] text-[13.5px] leading-[1.62] text-[var(--muted-foreground)]">
                      {item.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {hasPoints && isOpen && (
                        <m.ul
                          id={`exp-details-${item.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1.5 border-l border-[var(--border-strong)] py-0.5 pl-3.5 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                            {item.points?.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </div>
                        </m.ul>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] dark:border-white/[0.08] dark:bg-white/[0.03]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </m.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
