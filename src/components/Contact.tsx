import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
} from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";
import { AUTHOR_AVATAR, AUTHOR_COLORS } from "../lib/avatars";

const EMAIL = "tushalanand4@gmail.com";

function useIndiaTime() {
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date())
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const istTime = useIndiaTime();
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const rawImageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const imageY = useSpring(rawImageY, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Ignore clipboard denial */
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="pt-10 pb-14 sm:pt-14 sm:pb-18"
    >
      <div className="page-col">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="section-heading">Contact</h2>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--subtle)]">
            <Clock size={12} aria-hidden="true" />
            <span>IST · {istTime}</span>
          </span>
        </div>

        <m.div
          ref={cardRef}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-2xl border border-[#d4d4cd] bg-white shadow-[0_18px_48px_-24px_rgba(20,20,19,0.2),0_2px_6px_-2px_rgba(20,20,19,0.06)] transition-shadow duration-300 hover:shadow-[0_24px_56px_-24px_rgba(20,20,19,0.26),0_4px_10px_-4px_rgba(20,20,19,0.08)]"
        >
          {/* Top scenic aqueduct window */}
          <div className="relative h-48 overflow-hidden bg-[#1b1b18] sm:h-60">
            <m.div
              style={reduce ? undefined : { y: imageY }}
              className="h-[118%] w-full -translate-y-[9%] will-change-transform"
            >
              <img
                src="/aqueduct-1536.jpg"
                srcSet="/aqueduct-768.jpg 768w, /aqueduct-1536.jpg 1536w"
                sizes="(max-width: 780px) 92vw, 732px"
                loading="lazy"
                alt=""
                className="h-full w-full object-cover object-center"
              />
            </m.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/15" />

            {/* Top-left frosted status badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/88 px-3 py-1 text-[11px] font-medium text-[#141413] shadow-[0_2px_10px_rgba(0,0,0,0.12)] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
              <span>Available for roles</span>
            </div>

            {/* Top-right Winkfold stamp postmark */}
            <div className="absolute top-3.5 right-3.5 flex items-center gap-2 rounded-xl border border-dashed border-[#d4d4cd] bg-white/92 p-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.14)] backdrop-blur-md transition-transform duration-200 hover:-rotate-2 hover:scale-105">
              <BlocksAvatar
                avatar={AUTHOR_AVATAR}
                size={42}
                shape="auto"
                colors={AUTHOR_COLORS}
                motion="auto"
                embedStyles={false}
                interactive
              />
              <div className="hidden pr-1.5 font-mono text-[9px] leading-tight tracking-wider text-[#52524c] sm:block">
                <p className="font-semibold text-[#141413]">IN · 2026</p>
                <p>POST</p>
              </div>
            </div>

            {/* Bottom-left coordinate caption */}
            <p className="absolute bottom-3.5 left-4 font-mono text-[10px] tracking-wider text-white/85 drop-shadow">
              30.7688° N, 76.5754° E — MOHALI, INDIA
            </p>
          </div>

          {/* Perforated ticket tear divider with semicircle notches */}
          <div className="relative flex items-center bg-white">
            <span
              aria-hidden="true"
              className="absolute -left-2.5 h-5 w-5 rounded-full border border-[#d4d4cd] bg-[var(--bg)]"
            />
            <div className="w-full border-t border-dashed border-[#d4d4cd]" />
            <span
              aria-hidden="true"
              className="absolute -right-2.5 h-5 w-5 rounded-full border border-[#d4d4cd] bg-[var(--bg)]"
            />
          </div>

          {/* Bottom correspondence panel */}
          <div className="p-5 sm:p-8">
            <div className="space-y-2">
              <h3
                id="contact-title"
                className="font-display text-[1.7rem] font-semibold leading-[1.14] tracking-[-0.035em] text-[var(--text)] sm:text-[2.05rem]"
              >
                Let&rsquo;s build something{" "}
                <span className="text-[var(--muted-foreground)]">together.</span>
              </h3>
              <p className="max-w-[54ch] text-[14px] leading-relaxed text-[var(--muted-foreground)]">
                Reach out for software engineering roles, frontend systems, or
                collaborative product work.
              </p>
            </div>

            {/* Email copy capsule */}
            <div className="mt-6">
              <div className="flex h-11 w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-[#dcdcda] bg-[var(--bg-subtle)] p-1 pl-3.5 shadow-[inset_0_1px_2px_rgba(20,20,19,0.03)] sm:max-w-md">
                <a
                  href={`mailto:${EMAIL}`}
                  className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-[var(--text)] hover:underline underline-offset-4"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className={`icon-chip h-8.5 min-h-[34px] shrink-0 px-3 text-xs ${
                    copied ? "icon-chip-copied" : ""
                  }`}
                >
                  {copied ? (
                    <Check size={13} aria-hidden="true" />
                  ) : (
                    <Copy size={13} aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:items-center">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/pandeYtushal"
                  className="icon-chip min-h-[36px] w-full px-2 text-xs sm:min-h-[32px] sm:w-auto sm:px-2.5"
                >
                  <Github size={13} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/tushal-anand18/"
                  className="icon-chip min-h-[36px] w-full px-2 text-xs sm:min-h-[32px] sm:w-auto sm:px-2.5"
                >
                  <Linkedin size={13} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://medium.com/@tushalpandey"
                  className="icon-chip min-h-[36px] w-full px-2 text-xs sm:min-h-[32px] sm:w-auto sm:px-2.5"
                >
                  <span>Medium</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>

              <span className="text-center font-mono text-[11px] text-[var(--subtle)] sm:text-right">
                Usually replies within 24h
              </span>
            </div>
          </div>

          <span role="status" className="sr-only">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </m.div>
      </div>
    </section>
  );
}
