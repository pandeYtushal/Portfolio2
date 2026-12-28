import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { EASE_OUT } from "../lib/motion";
import { AUTHOR_AVATAR, AUTHOR_COLORS } from "../lib/avatars";
import { useToast } from "../hooks/useToast";
import ThemeToggle from "./ThemeToggle";

const EMAIL = "tushalanand4@gmail.com";

function ProjectPreviewLink({
  to,
  label,
  image,
  alt,
  tilt,
}: {
  to: string;
  label: string;
  image: string;
  alt: string;
  tilt: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <span className="relative inline-block">
      <Link
        to={to}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="rounded px-0.5 -mx-0.5 font-medium text-[var(--text)] underline decoration-[#cfcfc8] underline-offset-4 transition-all duration-200 hover:bg-[var(--bg-subtle)] hover:decoration-[#141413] dark:decoration-white/25 dark:hover:bg-white/[0.06] dark:hover:decoration-white/85"
      >
        {label}
      </Link>

      <AnimatePresence>
        {hovered && (
          <m.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.94, rotate: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
            exit={{ opacity: 0, y: 4, scale: 0.96, rotate: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 hidden w-44 -translate-x-1/2 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-[0_14px_32px_-10px_rgba(20,20,19,0.28)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.7)] [@media(hover:hover)]:block"
          >
            <img
              src={image}
              width={640}
              height={360}
              alt={alt}
              className="aspect-[16/9] w-full rounded-[5px] object-cover"
            />
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      showToast(`Copied ${EMAIL}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Ignore clipboard denial */
    }
  }

  return (
    <section
      id="home"
      aria-labelledby="cover-name"
      className="pt-10 pb-10 sm:pt-20 sm:pb-14"
    >
      <div className="page-col">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="space-y-6 sm:space-y-7"
        >
          <div className="flex items-start justify-between gap-2.5 sm:gap-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-5">
              <div className="group relative shrink-0">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-3xl bg-[#FA167F]/20 opacity-45 blur-xl transition-opacity duration-500 group-hover:opacity-80 dark:bg-[#FA167F]/30 dark:opacity-35 dark:group-hover:opacity-70"
                />
                <div className="relative rounded-2xl border border-[var(--border-chip)] bg-[var(--bg-elevated)] p-1 shadow-[0_6px_20px_-10px_rgba(20,20,19,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:border-[var(--border-hover)] group-hover:shadow-[0_12px_28px_-12px_rgba(250,22,127,0.32)] sm:p-1.5 dark:border-white/[0.14] dark:bg-gradient-to-b dark:from-white/[0.09] dark:to-white/[0.02] dark:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]">
                  <BlocksAvatar
                    avatar={AUTHOR_AVATAR}
                    size={54}
                    shape="auto"
                    colors={AUTHOR_COLORS}
                    motion="auto"
                    embedStyles={false}
                    interactive
                    className="sm:h-[72px] sm:w-[72px]"
                  />
                </div>
              </div>

              <div className="min-w-0 space-y-1">
                <h1
                  id="cover-name"
                  className="font-display text-[1.52rem] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text)] min-[400px]:text-[1.72rem] sm:text-[2.9rem] sm:leading-[1.03] sm:tracking-[-0.045em]"
                >
                  Tushal Anand
                </h1>
                <p className="flex flex-col gap-0.5 text-[12.5px] text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:gap-2 sm:text-[14px]">
                  <span>Software Engineer</span>
                  <span aria-hidden="true" className="hidden text-[var(--subtle)] sm:inline">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} aria-hidden="true" className="text-[var(--subtle)]" />
                    Mohali, India
                  </span>
                </p>
              </div>
            </div>

            <ThemeToggle className="mt-0.5 h-8 w-8 sm:mt-1 sm:h-9 sm:w-9" />
          </div>

          <p className="max-w-[54ch] text-[15.5px] leading-[1.68] tracking-[-0.008em] text-[var(--muted-foreground)] sm:text-[17.5px] sm:leading-[1.68]">
            I build fast, minimal web apps with{" "}
            <span className="font-medium text-[var(--text)]">React</span> and{" "}
            <span className="font-medium text-[var(--text)]">TypeScript</span>,
            browser agents like{" "}
            <ProjectPreviewLink
              to="/project/hunter"
              label="Hunter"
              image="/hunter-640.webp"
              alt="Hunter preview"
              tilt={-1.5}
            />
            , and Windows tools like{" "}
            <ProjectPreviewLink
              to="/project/pulse"
              label="Pulse"
              image="/Pulse-640.webp"
              alt="Pulse preview"
              tilt={1.5}
            />
            .
          </p>

          {/* Balanced 2-row grid on mobile, inline flex row on desktop */}
          <div className="space-y-2 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:space-y-0">
            <div className="grid grid-cols-2 gap-2 sm:contents">
              <a
                href={`mailto:${EMAIL}`}
                className="icon-chip icon-chip-primary w-full sm:w-auto"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                title="Copy email address"
                className={`icon-chip w-full sm:w-auto ${
                  copied ? "icon-chip-copied" : ""
                }`}
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>

            <span
              aria-hidden="true"
              className="mx-1 hidden h-5 w-px bg-[var(--border-strong)] sm:inline-block"
            />

            <div className="grid grid-cols-3 gap-1.5 sm:contents sm:gap-2">
              <Link
                to="/resume"
                className="icon-chip w-full gap-1 px-1.5 text-[12px] sm:w-auto sm:gap-[0.45rem] sm:px-3.5 sm:text-[0.8125rem]"
              >
                <FileText size={13} aria-hidden="true" className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                <span>Resume</span>
              </Link>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/pandeYtushal"
                className="icon-chip w-full gap-1 px-1.5 text-[12px] sm:w-auto sm:gap-[0.45rem] sm:px-3.5 sm:text-[0.8125rem]"
              >
                <Github size={13} aria-hidden="true" className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                <span>GitHub</span>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/tushal-anand18/"
                className="icon-chip w-full gap-1 px-1.5 text-[12px] sm:w-auto sm:gap-[0.45rem] sm:px-3.5 sm:text-[0.8125rem]"
              >
                <Linkedin size={13} aria-hidden="true" className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
