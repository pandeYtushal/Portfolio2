import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Footer from "../components/Footer";
import {
  MEDIUM_URL,
  WRITING_DATA,
  type Article,
  type WritingCategory,
} from "../data/writing";
import { EASE_OUT, SPRINGS } from "../lib/motion";
import { BASE_URL, useSEO } from "../hooks/useSEO";

type FilterId = "all" | WritingCategory;

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI Agents" },
  { id: "frontend", label: "Frontend" },
  { id: "career", label: "Career" },
];

function ArticleRow({
  article,
  index,
  featured,
}: {
  article: Article;
  index: number;
  featured: boolean;
}) {
  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, delay: index * 0.03, ease: EASE_OUT }}
      className="transition-opacity duration-200 group-hover/list:opacity-45 hover:!opacity-100"
    >
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={article.url}
        className={`group grid gap-2.5 border-b border-[var(--border)] transition-colors active:opacity-70 sm:grid-cols-12 sm:gap-6 ${
          featured ? "py-7 sm:py-11" : "py-6 sm:py-8"
        }`}
      >
        {/* Date and read time column */}
        <div className="flex items-center gap-3 sm:col-span-3 sm:flex-col sm:items-start sm:gap-1 sm:pt-1">
          <time className="font-mono text-[12px] tabular-nums text-[var(--muted-foreground)]">
            {article.date}
          </time>
          <span className="font-mono text-[11px] text-[var(--subtle)]">
            {article.readTime}
          </span>
        </div>

        {/* Title, excerpt, and topic */}
        <div className="space-y-2.5 sm:col-span-9">
          <div className="flex flex-wrap items-center gap-2">
            {featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--text)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Latest
              </span>
            )}
            <span className="font-mono text-[11px] text-[var(--subtle)]">
              {article.tag}
            </span>
          </div>

          <h2
            className={`font-display font-semibold tracking-[-0.025em] text-[var(--text)] transition-colors ${
              featured
                ? "text-[1.45rem] leading-[1.2] sm:text-[1.75rem]"
                : "text-[1.18rem] leading-[1.28] sm:text-[1.3rem]"
            }`}
          >
            <span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-[var(--border-hover)]">
              {article.title}
            </span>
            <ArrowUpRight
              size={featured ? 18 : 15}
              aria-hidden="true"
              className="ml-1.5 inline-block -translate-y-0.5 text-[var(--subtle)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:text-[var(--text)]"
            />
          </h2>

          <p className="max-w-[60ch] text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
            {article.excerpt}
          </p>

          <p className="inline-flex items-center gap-1 pt-1 text-[13px] font-medium text-[var(--text)] opacity-80 transition-opacity group-hover:opacity-100">
            <span>Read on Medium</span>
            <ArrowUpRight
              size={12}
              aria-hidden="true"
              className="text-[var(--subtle)] transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-[var(--text)]"
            />
          </p>
        </div>
      </a>
    </m.article>
  );
}

export default function WritingPage() {
  const [filter, setFilter] = useState<FilterId>("all");

  useSEO({
    title: "Writing — Tushal Anand",
    description:
      "Essays by Tushal Anand on autonomous browser agents, frontend CSS craft, hiring shifts, and learning by shipping real software.",
    canonical: `${BASE_URL}/writing`,
    ogImage: `${BASE_URL}/og.png`,
  });

  const visibleArticles =
    filter === "all"
      ? WRITING_DATA
      : WRITING_DATA.filter((article) => article.category === filter);

  return (
    <>
      <Navbar />
      <PageHeader />

      <main id="main-content" tabIndex={-1} className="pt-6 pb-14 sm:pt-12 sm:pb-24">
        <div className="page-col">
          {/* Page heading and category filters */}
          <div className="mb-2 flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:pb-6">
            <div className="space-y-2">
              <p className="section-eyebrow">
                Essays · {WRITING_DATA.length} published
              </p>
              <h1 className="font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-[var(--text)] sm:text-[2.75rem]">
                Writing
              </h1>
              <p className="max-w-[54ch] text-[15px] text-[var(--muted-foreground)]">
                Essays on browser agents, frontend craft, and shipping software.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter writing by topic"
              className="no-scrollbar flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] p-1 sm:w-fit sm:gap-1 sm:overflow-visible"
            >
              {FILTERS.map((item) => {
                const selected = filter === item.id;
                const count =
                  item.id === "all"
                    ? WRITING_DATA.length
                    : WRITING_DATA.filter((a) => a.category === item.id).length;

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
                        layoutId="writing-filter-pill"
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

          {/* Open editorial essay list */}
          <div className="group/list">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleArticles.map((article, index) => (
                <ArticleRow
                  key={article.id}
                  article={article}
                  index={index}
                  featured={filter === "all" && index === 0}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* External Medium archive link */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13.5px] text-[var(--muted-foreground)]">
              All essays are published on Medium.
            </p>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={MEDIUM_URL}
              className="group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 text-[13px] font-medium text-[var(--text)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)] sm:min-h-0 sm:w-fit"
            >
              <span>Follow on Medium</span>
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="text-[var(--subtle)] transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-[var(--text)]"
              />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
