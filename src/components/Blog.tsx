import { m } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";

interface Article {
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  readTime: string;
  url: string;
}

const articles: Article[] = [
  {
    title: "From Chatbots to Browser Agents: Building Hunterr",
    excerpt:
      "Multi-agent execution loops using visual coordinates, DOM heuristics, and self-healing routers.",
    tag: "AI Agents",
    date: "Jul 2026",
    readTime: "6 min",
    url: "https://medium.com/@tushalpandey/from-chatbots-to-browser-agents-building-hunterr-d33d23266d97",
  },
  {
    title: "The Placement Game Has Changed. Most People Haven’t Noticed",
    excerpt:
      "A grounded look at skills-based hiring and what is actually working for engineers in 2026.",
    tag: "Career",
    date: "May 2026",
    readTime: "5 min",
    url: "https://medium.com/@tushalpandey/the-job-placement-game-has-changed-most-people-havent-noticed-e8123e5c715a",
  },
  {
    title: "5 CSS Mistakes Every Beginner Makes (And How to Fix Them)",
    excerpt:
      "Practical guide to Flexbox alignment, layout traps, responsive scaling, and avoiding anti-patterns.",
    tag: "CSS",
    date: "Feb 2026",
    readTime: "4 min",
    url: "https://medium.com/@tushalpandey/5-css-mistakes-every-beginner-makes-and-how-to-fix-them-0dd1063e7659",
  },
  {
    title: "From Tutorial Hell to Building Real Projects",
    excerpt:
      "Moving past 10-hour video courses by embracing the blank IDE, stack traces, and real execution.",
    tag: "Mindset",
    date: "Dec 2025",
    readTime: "5 min",
    url: "https://medium.com/@tushalpandey/from-tutorial-hell-to-building-real-projects-1a29da0da735",
  },
];

export default function Blog() {
  return (
    <section id="blog" aria-labelledby="writing-title" className="py-10 sm:py-12">
      <div className="page-col">
        <div className="mb-2 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 id="writing-title" className="section-heading flex items-baseline gap-2.5">
            <span className="section-index">05</span>
            <span>Writing</span>
          </h2>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://medium.com/@tushalpandey"
            className="inline-flex items-center gap-1 rounded-md border border-transparent px-2 py-1 -mr-2 text-xs text-[var(--muted-foreground)] transition-all duration-150 hover:border-[var(--border-chip)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
          >
            <span>Medium</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {articles.map((article, index) => (
            <m.a
              key={article.url}
              target="_blank"
              rel="noopener noreferrer"
              href={article.url}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, delay: index * 0.05, ease: EASE_OUT }}
              className="group relative flex flex-col justify-between gap-2 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] before:pointer-events-none before:absolute before:-inset-x-3 before:inset-y-1 before:-z-10 before:rounded-lg before:bg-transparent before:transition-colors before:duration-300 hover:before:bg-[var(--bg-subtle)] active:scale-[0.996] sm:flex-row sm:items-start sm:gap-4 dark:hover:before:bg-white/[0.028]"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[14px] font-medium text-[var(--text)] transition-transform duration-150 group-hover:translate-x-0.5">
                    {article.title}
                  </span>
                  <span className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] dark:border-white/[0.09] dark:bg-white/[0.04]">
                    {article.tag}
                  </span>
                </div>
                <p className="line-clamp-1 text-[12.5px] text-[var(--muted-foreground)]">
                  {article.excerpt}
                </p>
              </div>

              <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[var(--subtle)] sm:pt-0.5">
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
                <span className="inline-grid h-6 w-6 place-items-center rounded-md border border-transparent transition-all duration-150 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--bg-elevated)] group-hover:text-[var(--text)] group-hover:shadow-[0_1px_2px_rgba(20,20,19,0.06)]">
                  <ArrowUpRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-px group-hover:-translate-y-px"
                  />
                </span>
              </span>
            </m.a>
          ))}
        </div>
      </div>
    </section>
  );
}
