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

export default function StackMarquee() {
  return (
    <section id="tools" aria-labelledby="skills-title" className="py-10 sm:py-12">
      <div className="page-col">
        <h2
          id="skills-title"
          className="section-heading mb-5 border-b border-[var(--border)] pb-3"
        >
          Skills
        </h2>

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
                    className="rounded-md border border-[#dededa] bg-gradient-to-b from-white to-[#f9f9f7] px-2.5 py-1 font-mono text-[11.5px] text-[var(--text)] shadow-[0_1px_2px_rgba(20,20,19,0.04)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b9b9b2] hover:bg-white hover:shadow-[0_6px_14px_-6px_rgba(20,20,19,0.12)]"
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
