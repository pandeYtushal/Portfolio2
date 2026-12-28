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
import { useToast } from "../hooks/useToast";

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
  const { showToast } = useToast();
  const istTime = useIndiaTime();
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const rawImageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const imageY = useSpring(rawImageY, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      showToast(`Copied ${EMAIL}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Ignore clipboard denial */
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-9 pb-14 sm:py-16 sm:pb-20"
    >
      <div className="page-col">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="section-eyebrow">Contact</p>
            <h2 id="contact-title" className="section-heading">
              Let&rsquo;s build something together
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--muted-foreground)]">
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
          className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] lg:grid lg:grid-cols-12"
        >
          {/* Aqueduct photo panel */}
          <div className="relative h-48 overflow-hidden bg-[#1b1b18] sm:h-56 lg:col-span-5 lg:h-auto lg:min-h-[300px]">
            <m.div
              style={reduce ? undefined : { y: imageY }}
              className="h-[116%] w-full -translate-y-[8%] will-change-transform"
            >
              <img
                src="/aqueduct-1536.jpg"
                srcSet="/aqueduct-768.jpg 768w, /aqueduct-1536.jpg 1536w"
                sizes="(max-width: 1024px) 94vw, 460px"
                loading="lazy"
                alt=""
                className="h-full w-full object-cover object-center"
              />
            </m.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15" />

            {/* Winkfold stamp postmark */}
            <div className="absolute top-4 right-4 flex items-center gap-2 rounded-xl border border-dashed border-[#d4d4cd] bg-white/92 p-1.5 backdrop-blur-md transition-transform duration-200 hover:-rotate-2 hover:scale-105 dark:border-white/25 dark:bg-[#0c0c0e]/85">
              <BlocksAvatar
                avatar={AUTHOR_AVATAR}
                size={38}
                shape="auto"
                colors={AUTHOR_COLORS}
                motion="auto"
                embedStyles={false}
                interactive
              />
              <div className="hidden pr-1.5 font-mono text-[9px] leading-tight tracking-wider text-[#52524c] dark:text-[#a1a1aa] sm:block">
                <p className="font-semibold text-[#141414] dark:text-[#f4f4f5]">
                  IN · 2026
                </p>
                <p>POST</p>
              </div>
            </div>

            <p className="absolute bottom-3.5 left-4 font-mono text-[10px] tracking-wider text-white/90 drop-shadow">
              30.7688° N, 76.5754° E — MOHALI, INDIA
            </p>
          </div>

          {/* Contact details and links */}
          <div className="flex flex-col justify-between gap-5 p-5 sm:gap-6 sm:p-8 lg:col-span-7">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#dcfce7] px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] text-[#166534] dark:bg-[#14532d]/60 dark:text-[#86efac]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Available for work</span>
              </p>

              <p className="max-w-[50ch] text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
                Reach out for software engineering roles, frontend systems, or
                collaborative product work. I usually reply within 24 hours.
              </p>

              {/* Copyable email bar */}
              <div className="pt-2">
                <div className="flex h-12 w-full min-w-0 items-center justify-between gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-1 pl-4 sm:max-w-md sm:pl-5">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="min-w-0 flex-1 truncate font-mono text-[12px] text-[var(--text)] hover:underline underline-offset-4 sm:text-[13px]"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className={`icon-chip min-h-[38px] shrink-0 px-3.5 text-xs sm:px-4 ${
                      copied ? "icon-chip-copied" : "icon-chip-primary"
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
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="grid w-full grid-cols-3 gap-1.5 sm:flex sm:w-auto sm:items-center sm:gap-2">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/pandeYtushal"
                  className="icon-chip min-h-[42px] w-full whitespace-nowrap px-2 text-[11.5px] sm:min-h-[36px] sm:w-auto sm:px-3 sm:text-xs"
                >
                  <Github size={13} aria-hidden="true" className="shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/tushal-anand18/"
                  className="icon-chip min-h-[42px] w-full whitespace-nowrap px-2 text-[11.5px] sm:min-h-[36px] sm:w-auto sm:px-3 sm:text-xs"
                >
                  <Linkedin size={13} aria-hidden="true" className="shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://medium.com/@tushalpandey"
                  className="icon-chip min-h-[42px] w-full whitespace-nowrap px-2 text-[11.5px] sm:min-h-[36px] sm:w-auto sm:px-3 sm:text-xs"
                >
                  <span>Medium</span>
                  <ArrowUpRight size={12} aria-hidden="true" className="shrink-0" />
                </a>
              </div>

              <span className="w-full text-center font-mono text-[11px] text-[var(--subtle)] sm:w-auto sm:text-right">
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
