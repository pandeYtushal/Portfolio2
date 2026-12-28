import { useState } from "react";
import { m } from "motion/react";
import { EASE_OUT, SPRINGS, VIEWPORT } from "../lib/motion";

type CategoryId = "all" | "languages" | "interfaces" | "delivery";

const GROUPS: Array<{
  id: Exclude<CategoryId, "all">;
  label: string;
  caption: string;
  items: string[];
}> = [
  {
    id: "languages",
    label: "Languages",
    caption: "Core & querying",
    items: ["TypeScript", "JavaScript", "C++", "C", "Python", "SQL"],
  },
  {
    id: "interfaces",
    label: "Interfaces",
    caption: "UI & motion",
    items: ["React", "Next.js", "Tailwind CSS", "Motion", "Figma"],
  },
  {
    id: "delivery",
    label: "Data & Delivery",
    caption: "APIs & shipping",
    items: ["Node.js", "PostgreSQL", "Firebase", "Git", "GitHub", "Vercel", "AWS"],
  },
];

const TABS: Array<{ id: CategoryId; label: string }> = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "interfaces", label: "Interfaces" },
  { id: "delivery", label: "Data & Delivery" },
];

export default function Skills() {
  const [active, setActive] = useState<CategoryId>("all");

  const visibleGroups =
    active === "all" ? GROUPS : GROUPS.filter((group) => group.id === active);

  const totalCount = GROUPS.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <section id="tools" aria-labelledby="skills-title" className="py-9 sm:py-20">
      <div className="page-col">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="section-eyebrow">Toolkit · {totalCount} technologies</p>
            <h2 id="skills-title" className="section-heading">
              Skills &amp; technologies
            </h2>
          </div>

          {/* Category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="no-scrollbar flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1 sm:w-fit sm:gap-1 sm:overflow-visible"
          >
            {TABS.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActive(tab.id)}
                  className={`relative min-h-[34px] flex-1 shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors duration-200 sm:flex-none sm:px-3.5 sm:text-[12.5px] ${
                    selected
                      ? "text-[var(--bg)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--text)]"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="skills-tab-indicator"
                      transition={SPRINGS.ui}
                      className="absolute inset-0 rounded-full bg-[var(--text)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped skills list */}
        <m.dl
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
        >
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-7"
            >
              <dt className="flex items-baseline justify-between gap-2 sm:col-span-3 sm:flex-col sm:gap-1">
                <span className="font-display text-[15px] font-semibold text-[var(--text)]">
                  {group.label}
                </span>
                <span className="font-mono text-[11px] text-[var(--subtle)]">
                  {group.caption}
                </span>
              </dt>

              <dd className="flex flex-wrap items-baseline gap-x-4 gap-y-2 sm:col-span-9 sm:gap-x-6 sm:gap-y-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-display text-[1.08rem] font-medium tracking-[-0.02em] text-[var(--text)]/80 transition-all duration-200 hover:text-[var(--text)] hover:underline decoration-[var(--border-hover)] underline-offset-8 sm:text-[1.35rem]"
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
