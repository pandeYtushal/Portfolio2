import { Link } from "react-router-dom";
import { m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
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
      "Architected the Private Practice & Patient Care Portal — a full-stack clinical workspace built for separate patient and physician workflows.",
    highlights: [
      "Separate patient and physician portals with role-specific flows.",
      "Integrated consultation scheduling and medical record tracking.",
    ],
    tags: ["React", "TypeScript", "Full-stack"],
  },
  {
    id: "punjab-agro",
    company: "Punjab Agro Center",
    role: "Software Development Intern",
    type: "Remote · Internship",
    period: "Apr — Sep 2026",
    summary:
      "Developed and maintained the company’s official business website across desktop and mobile, turning business requirements into shipped features.",
    highlights: [
      "Implemented responsive UI components, functionality updates, and CMS workflows.",
      "Collaborated with management and handled testing, debugging, and maintenance.",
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
      "Deployed smart contracts on EVM networks and built interactive frontend interfaces that read and write live on-chain state.",
    highlights: [
      "Wrote, tested, and deployed Solidity smart contracts.",
      "Connected React/JavaScript frontends to wallet and contract events.",
    ],
    tags: ["Solidity", "EVM", "Web3.js", "Ethers.js"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-9 sm:py-20"
    >
      <div className="page-col">
        {/* Section header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="section-eyebrow">Experience · {EXPERIENCE.length} roles</p>
            <h2 id="experience-title" className="section-heading">
              Work history &amp; internships
            </h2>
          </div>

          <Link to="/resume" className="icon-chip min-h-[42px] w-full shrink-0 sm:min-h-[36px] sm:w-fit">
            <span>View resume</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {/* Timeline rows */}
        <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {EXPERIENCE.map((item, index) => (
            <m.li
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.4, delay: index * 0.05, ease: EASE_OUT }}
              className="group relative grid gap-3.5 py-6 transition-colors duration-200 md:grid-cols-12 md:gap-8 md:py-9"
            >
              {/* Hover accent rule */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 -left-4 hidden w-[2px] origin-center scale-y-0 rounded-full bg-[var(--text)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 md:block"
              />

              {/* Period and engagement type */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:col-span-3 md:flex-col md:items-start md:gap-1.5 md:pt-1">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] tabular-nums text-[var(--text)]">
                  {item.current && (
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                  )}
                  <span>{item.period}</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--subtle)]">
                  {item.type}
                </span>
              </div>

              {/* Company, role, and summary */}
              <div className="space-y-2.5 md:col-span-5">
                <div>
                  <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.025em] text-[var(--text)] transition-transform duration-200 group-hover:translate-x-0.5">
                    {item.company}
                  </h3>
                  <p className="text-[14px] text-[var(--muted-foreground)]">
                    {item.role}
                  </p>
                </div>
                <p className="text-[14px] leading-[1.6] text-[var(--muted-foreground)]">
                  {item.summary}
                </p>
              </div>

              {/* Highlights and stack */}
              <div className="flex flex-col justify-between gap-4 md:col-span-4 md:pt-1">
                <ul className="space-y-2 text-[13px] leading-[1.5] text-[var(--muted-foreground)]">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text)]/45"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
