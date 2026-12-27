import { useState } from "react";
import { Link } from "react-router-dom";
import { m } from "motion/react";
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

const EMAIL = "tushalanand4@gmail.com";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="space-y-5 sm:space-y-6"
        >
          <div className="flex items-center gap-3.5 sm:gap-5">
            <div className="shrink-0 rounded-2xl border border-[#dcdcda] bg-[var(--bg-subtle)] p-1.5 shadow-[0_2px_6px_-2px_rgba(20,20,19,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#b9b9b2] hover:shadow-[0_8px_20px_-8px_rgba(20,20,19,0.16)]">
              <BlocksAvatar
                avatar={AUTHOR_AVATAR}
                size={60}
                shape="auto"
                colors={AUTHOR_COLORS}
                motion="auto"
                embedStyles={false}
                interactive
                className="sm:h-[68px] sm:w-[68px]"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <h1
                id="cover-name"
                className="font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text)] sm:text-[2.45rem]"
              >
                Tushal Anand
              </h1>
              <p className="flex flex-col gap-0.5 text-[13px] text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:gap-2 sm:text-[13.5px]">
                <span>Software Engineer</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} aria-hidden="true" />
                  Mohali, India
                </span>
              </p>
              <p className="inline-flex items-center gap-2 pt-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--subtle)]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Available for roles</span>
              </p>
            </div>
          </div>

          <p className="max-w-[58ch] text-[15px] leading-[1.68] text-[var(--muted-foreground)] sm:text-[16.5px] sm:leading-[1.7]">
            I build fast, minimal web apps with{" "}
            <span className="font-medium text-[var(--text)]">React</span> and{" "}
            <span className="font-medium text-[var(--text)]">TypeScript</span>,
            browser agents like{" "}
            <Link
              to="/project/hunter"
              className="rounded px-0.5 -mx-0.5 font-medium text-[var(--text)] underline decoration-[#cfcfc8] underline-offset-4 transition-all duration-200 hover:bg-[var(--bg-subtle)] hover:decoration-[#141413]"
            >
              Hunter
            </Link>
            , and Windows tools like{" "}
            <Link
              to="/project/pulse"
              className="rounded px-0.5 -mx-0.5 font-medium text-[var(--text)] underline decoration-[#cfcfc8] underline-offset-4 transition-all duration-200 hover:bg-[var(--bg-subtle)] hover:decoration-[#141413]"
            >
              Pulse
            </Link>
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
                className={`icon-chip w-full sm:w-auto ${copied ? "icon-chip-copied" : ""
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
