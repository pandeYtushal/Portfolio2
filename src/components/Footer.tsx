import { Link } from "react-router-dom";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowUpRight } from "lucide-react";
import { AUTHOR_AVATAR, AUTHOR_COLORS } from "../lib/avatars";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Resume", to: "/resume" },
  { label: "Writing", to: "/writing" },
  { label: "Contact", to: "/about#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/pandeYtushal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tushal-anand18/" },
  { label: "Medium", href: "https://medium.com/@tushalpandey" },
  { label: "Email", href: "mailto:tushalanand4@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg-subtle)] pt-10 pb-[max(2rem,env(safe-area-inset-bottom))] dark:bg-[#09090b] sm:pt-12">
      <div className="page-col">
        <div className="grid gap-8 sm:grid-cols-12">
          <div className="space-y-3 sm:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex overflow-hidden rounded-lg ring-1 ring-black/5 dark:ring-white/15">
                <BlocksAvatar
                  avatar={AUTHOR_AVATAR}
                  size={28}
                  shape="auto"
                  colors={AUTHOR_COLORS}
                  motion="hover"
                  embedStyles={false}
                  interactive
                />
              </span>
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
              Sections
            </p>
            <ul className="grid grid-cols-2 gap-1 text-[13px]">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="-ml-2 inline-flex min-h-[38px] items-center rounded-full px-2.5 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] sm:min-h-0 sm:py-1"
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
                    className="group -ml-2 inline-flex min-h-[38px] items-center gap-1 rounded-full px-2.5 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] sm:min-h-0 sm:py-1"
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

        <div
          aria-hidden="true"
          className="mt-10 select-none border-t border-[var(--border)] pt-6 pb-2"
        >
          <p className="text-center font-display text-[clamp(2.2rem,13vw,5.4rem)] font-semibold leading-none tracking-[-0.04em] text-[#dcdcd7] transition-colors duration-300 hover:text-[var(--text)] dark:text-white/[0.08] dark:hover:text-[var(--text)]">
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
