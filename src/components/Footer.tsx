import { Link } from "react-router-dom";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowUpRight } from "lucide-react";
import { AUTHOR_AVATAR, AUTHOR_COLORS } from "../lib/avatars";

const navLinks = [
  { label: "Selected work", to: "/#projects" },
  { label: "Experience", to: "/#experience" },
  { label: "Skills", to: "/#tools" },
  { label: "About", to: "/#about" },
  { label: "Writing", to: "/#blog" },
  { label: "Resume", to: "/resume" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/pandeYtushal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tushal-anand18/" },
  { label: "Medium", href: "https://medium.com/@tushalpandey" },
  { label: "Email", href: "mailto:tushalanand4@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="mt-4 overflow-hidden border-t border-[var(--border)] bg-[var(--bg-subtle)] pt-12 pb-8 dark:border-white/[0.07] dark:bg-[#070709]">
      <div className="page-col">
        <div className="grid gap-8 sm:grid-cols-12">
          <div className="space-y-3 sm:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg border border-[var(--border-chip)] bg-[var(--bg-elevated)] p-1 shadow-[0_1px_2px_rgba(20,20,19,0.05)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
                <BlocksAvatar
                  avatar={AUTHOR_AVATAR}
                  size={28}
                  shape="auto"
                  colors={AUTHOR_COLORS}
                  motion="hover"
                  embedStyles={false}
                  interactive
                />
              </div>
              <div>
                <p className="font-display text-sm font-semibold tracking-tight text-[var(--text)]">
                  Tushal Anand
                </p>
                <p className="font-mono text-[10.5px] text-[var(--subtle)]">
                  Software Engineer
                </p>
              </div>
            </div>
            <p className="max-w-xs text-[13px] leading-relaxed text-[var(--muted-foreground)]">
              Building clean React &amp; TypeScript interfaces, browser agents,
              and native desktop tools from India.
            </p>
          </div>

          <div className="space-y-2.5 sm:col-span-4">
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--subtle)]">
              Index
            </p>
            <ul className="grid grid-cols-2 gap-1 text-[13px]">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="-ml-2 inline-flex rounded-md px-2 py-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] hover:shadow-[0_1px_2px_rgba(20,20,19,0.04)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 sm:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--subtle)]">
              Elsewhere
            </p>
            <ul className="grid gap-1 text-[13px]">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    href={item.href}
                    className="group -ml-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[var(--muted-foreground)] transition-all hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] hover:shadow-[0_1px_2px_rgba(20,20,19,0.04)]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="text-[var(--subtle)] transition-transform group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-[var(--text)]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clean monospace signature wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none border-t border-[var(--border)] pt-6 pb-2"
        >
          <p className="px-0.5 text-center font-mono text-[clamp(2.4rem,10.5vw,5.4rem)] font-medium leading-none tracking-[-0.04em] bg-gradient-to-b from-[#d4d4cd] to-[#ecece7] bg-clip-text text-transparent transition-all duration-300 hover:from-[#141413] hover:to-[#5b5b55] dark:from-white/[0.16] dark:to-white/[0.04] dark:hover:from-[#f4f4f5] dark:hover:to-[#a1a1aa]">
            tushal.site
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 pr-14 font-mono text-[11px] text-[var(--subtle)]">
          <span>© {new Date().getFullYear()} Tushal Anand</span>
          <span>React, TypeScript &amp; @winkfold/avatars</span>
        </div>
      </div>
    </footer>
  );
}
