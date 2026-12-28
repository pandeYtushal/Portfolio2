import { m } from "motion/react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";

const groups = [
  {
    title: "Languages",
    items: ["C", "C++", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Interfaces",
    items: ["React", "Next.js", "Tailwind CSS", "Motion", "Figma"],
  },
  {
    title: "Data & Delivery",
    items: ["Node.js", "PostgreSQL", "Firebase", "Git", "GitHub", "Vercel", "AWS"],
  },
];

export default function Skills() {
  return (
    <section id="tools" aria-labelledby="skills-title" className="py-10 sm:py-12">
      <div className="page-col">
        <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 id="skills-title" className="section-heading flex items-baseline gap-2.5">
            <span className="section-index">03</span>
            <span>Skills</span>
          </h2>
          <span className="font-mono text-[11px] text-[var(--subtle)]">
            {groups.reduce((acc, g) => acc + g.items.length, 0)} tools
          </span>
        </div>

        <m.dl
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="divide-y divide-[var(--border)]"
        >
          {groups.map((group) => (
            <div
              key={group.title}
              className="grid gap-2.5 py-4 sm:grid-cols-[12rem_1fr] sm:items-baseline sm:gap-6"
            >
              <dt className="text-[13px] font-medium text-[var(--muted-foreground)]">
                {group.title}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--border-chip)] bg-gradient-to-b from-white to-[#f9f9f7] px-2.5 py-1 font-mono text-[11.5px] text-[var(--text)] shadow-[0_1px_2px_rgba(20,20,19,0.04)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:from-white hover:to-[#f1f1ec] hover:shadow-[0_6px_14px_-6px_rgba(20,20,19,0.12)] dark:border-white/[0.1] dark:bg-transparent dark:from-white/[0.06] dark:to-white/[0.02] dark:text-[#e4e4e7] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-white/[0.24] dark:hover:bg-transparent dark:hover:from-white/[0.14] dark:hover:to-white/[0.06] dark:hover:text-white dark:hover:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)]"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </m.dl>
      </div>
    </section>
  );
}
