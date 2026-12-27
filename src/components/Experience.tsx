import { m } from "motion/react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  points?: string[];
  meta: string;
}

const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance",
    company: "Freelance",
    role: "Full-Stack Developer · Self-employed",
    period: "Aug 2026 — Present",
    current: true,
    summary:
      "Built the Private Practice & Patient Care Portal — separate patient and physician workspaces connected to consultation scheduling and medical record tracking.",
    meta: "React · TypeScript · Full-stack integration",
  },
  {
    id: "punjab-agro",
    company: "Punjab Agro Center",
    role: "Software Development Intern · Remote",
    period: "Apr — Sep 2026",
    summary:
      "Developed and maintained the company’s official business website across desktop and mobile.",
    points: [
      "Implemented responsive UI components, functionality updates, and content management.",
      "Collaborated with business management to translate requirements into shipped features.",
      "Handled ongoing testing, debugging, and maintenance.",
    ],
    meta: "Remote Internship · Performance-based incentives",
  },
  {
    id: "metacrafters",
    company: "Metacrafters",
    role: "JavaScript & Web3 Intern",
    period: "Jun — Aug 2024",
    summary:
      "Deployed smart contracts and built web interfaces that read and write on-chain state.",
    meta: "Solidity · EVM · Web3.js · Ethers.js",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-10 sm:py-12"
    >
      <div className="page-col">
        <h2
          id="experience-title"
          className="section-heading mb-4 border-b border-[var(--border)] pb-3"
        >
          Experience
        </h2>

        <div className="grid gap-1">
          {EXPERIENCE.map((item, index) => (
            <m.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: index * 0.05, ease: EASE_OUT }}
              className="group -mx-3 rounded-xl px-3 py-4 transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--bg-subtle)]"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
                  <h3 className="font-display text-[15px] font-semibold tracking-tight text-[var(--text)]">
                    {item.company}
                  </h3>
                  <span className="text-[13px] text-[var(--muted-foreground)]">
                    {item.role}
                  </span>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-[var(--subtle)]">
                  {item.current && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    />
                  )}
                  {item.period}
                </span>
              </div>

              <p className="mt-2 max-w-[65ch] text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                {item.summary}
              </p>

              {item.points && (
                <ul className="mt-2 max-w-[65ch] list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}

              <p className="mt-2.5 font-mono text-[11px] text-[var(--subtle)]">
                {item.meta}
              </p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
