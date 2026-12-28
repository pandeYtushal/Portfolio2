import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Printer,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { BASE_URL, useSEO } from "../hooks/useSEO";
import { AUTHOR_AVATAR, AUTHOR_COLORS } from "../lib/avatars";
import { EASE_OUT, SPRINGS } from "../lib/motion";
import { useToast } from "../hooks/useToast";

const FILE_ID = "1YwOMTkVn22zcwVhdmSBUfm1ufE45nggO";
const VIEW_URL = `https://drive.google.com/file/d/${FILE_ID}/view`;
const PREVIEW_URL = `https://drive.google.com/file/d/${FILE_ID}/preview`;
const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${FILE_ID}`;

const EXPERIENCE_SUMMARY = [
  {
    company: "Freelance",
    role: "Full-Stack Developer · Self-employed",
    period: "Aug 2026 — Present",
    points: [
      "Built the Private Practice & Patient Care Portal with separate patient and physician workspaces.",
      "Integrated consultation scheduling and medical record tracking with React and TypeScript.",
    ],
  },
  {
    company: "Punjab Agro Center",
    role: "Software Development Intern · Remote",
    period: "Apr — Sep 2026",
    points: [
      "Developed and maintained the company’s official business website with responsive desktop and mobile components.",
      "Implemented UI improvements, content management updates, testing, debugging, and maintenance.",
    ],
  },
  {
    company: "Metacrafters",
    role: "JavaScript & Web3 Intern",
    period: "Jun — Aug 2024",
    points: [
      "Deployed smart contracts and built web interfaces reading and writing on-chain state (Solidity, Web3.js, Ethers.js).",
    ],
  },
];

const SKILL_GROUPS = [
  { label: "Languages", value: "C, C++, TypeScript, JavaScript, Python, SQL" },
  { label: "Interfaces", value: "React, Next.js, Tailwind CSS, Motion, Figma" },
  { label: "Data & Delivery", value: "Node.js, PostgreSQL, Firebase, Git, GitHub, Vercel, AWS" },
];

const ACHIEVEMENTS = [
  "Springer Publication — ICICC-2026 Research Paper",
  "NPTEL Certified — IoT, Cloud & Edge ML",
  "JSProof Certified — Metacrafters, JavaScript",
  "Research — Blockchain & ZK Cryptography",
];

type ResumeTab = "preview" | "summary";

export default function ResumePage() {
  const [tab, setTab] = useState<ResumeTab>("preview");
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const [frameLoaded, setFrameLoaded] = useState(false);

  useSEO({
    title: "Curriculum Vitae — Tushal Anand",
    description:
      "Tushal Anand’s software engineering experience, education and skills.",
    canonical: `${BASE_URL}/resume`,
    ogType: "profile",
  });

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${BASE_URL}/resume`);
      setCopied(true);
      showToast("Copied resume link");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Ignore clipboard denial */
    }
  }

  return (
    <>
      <div className="print:hidden">
        <Navbar />
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-5 pb-14 sm:pt-14 sm:pb-20"
      >
        <div className="page-narrow space-y-6">
          {/* Navigation and actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
            <div className="flex items-center justify-between gap-3">
              <Link to="/" className="icon-chip min-h-[40px] px-3.5 text-xs sm:min-h-[34px] sm:px-3">
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Home</span>
              </Link>

              <span className="sm:hidden">
                <ThemeToggle className="h-10 w-10" />
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={copyLink}
                className={`icon-chip min-h-[40px] whitespace-nowrap px-2.5 text-[11.5px] sm:min-h-[34px] sm:px-3 sm:text-xs ${
                  copied ? "icon-chip-copied" : ""
                }`}
              >
                {copied ? (
                  <Check size={13} aria-hidden="true" className="shrink-0" />
                ) : (
                  <Copy size={13} aria-hidden="true" className="shrink-0" />
                )}
                <span>{copied ? "Copied" : "Copy link"}</span>
              </button>

              <a
                href={DOWNLOAD_URL}
                className="icon-chip min-h-[40px] whitespace-nowrap px-2.5 text-[11.5px] sm:min-h-[34px] sm:px-3 sm:text-xs"
              >
                <Download size={13} aria-hidden="true" className="shrink-0" />
                <span className="sm:hidden">PDF</span>
                <span className="hidden sm:inline">Download PDF</span>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href={VIEW_URL}
                className="icon-chip icon-chip-primary min-h-[40px] whitespace-nowrap px-2.5 text-[11.5px] sm:min-h-[34px] sm:px-3 sm:text-xs"
              >
                <span className="sm:hidden">Drive</span>
                <span className="hidden sm:inline">Open in Drive</span>
                <ArrowUpRight size={13} aria-hidden="true" className="shrink-0" />
              </a>

              <span className="hidden sm:inline-flex">
                <ThemeToggle className="h-[34px] w-[34px]" />
              </span>
            </div>
          </div>

          {/* Resume header */}
          <m.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end"
          >
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-2xl border border-[var(--border-chip)] bg-[var(--bg-subtle)] p-1 shadow-[0_2px_6px_-2px_rgba(20,20,19,0.08)] dark:shadow-[0_2px_6px_-2px_rgba(0,0,0,0.45)] print:hidden">
                <BlocksAvatar
                  avatar={AUTHOR_AVATAR}
                  size={48}
                  shape="auto"
                  colors={AUTHOR_COLORS}
                  motion="auto"
                  embedStyles={false}
                  interactive
                />
              </div>

              <div>
                <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-3xl">
                  Tushal Anand
                </h1>
                <p className="mt-0.5 text-[13.5px] text-[var(--muted-foreground)]">
                  Software Engineer · B.E. CSE (2022–2026) · Mohali, India
                </p>
              </div>
            </div>

            {/* View mode switcher */}
            <div
              role="tablist"
              aria-label="Resume view mode"
              className="grid w-full grid-cols-2 items-center gap-1 rounded-lg border border-[var(--border-chip)] bg-[var(--bg-subtle)] p-1 sm:inline-flex sm:w-fit print:hidden"
            >
              {(
                [
                  { id: "preview", label: "PDF Preview" },
                  { id: "summary", label: "Quick View" },
                ] as const
              ).map((item) => {
                const selected = tab === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setTab(item.id)}
                    className={`relative min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-300 sm:min-h-0 ${
                      selected
                        ? "text-[var(--text)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--text)]"
                    }`}
                  >
                    {selected && (
                      <m.span
                        layoutId="resume-tab-pill"
                        transition={SPRINGS.ui}
                        className="absolute inset-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_1px_4px_rgba(20,20,19,0.08)] dark:border-white/[0.12] dark:bg-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </m.header>

          {/* Resume body */}
          <AnimatePresence mode="wait" initial={false}>
            {tab === "preview" ? (
              <m.div
                key="preview"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] shadow-[0_14px_38px_-24px_rgba(20,20,19,0.18)] dark:shadow-[0_14px_38px_-24px_rgba(0,0,0,0.75)]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs text-[var(--muted-foreground)]">
                  <span className="inline-flex min-w-0 items-center gap-2 truncate font-mono text-[11px]">
                    <FileText size={13} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">Tushal_Anand_Resume.pdf</span>
                  </span>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={VIEW_URL}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] text-[var(--text)] hover:underline sm:hidden"
                  >
                    <span>Open</span>
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </a>
                  <span className="hidden font-mono text-[10.5px] text-[var(--subtle)] sm:inline">
                    Google Drive Viewer
                  </span>
                </div>

                <div className="relative h-[64svh] min-h-[420px] w-full sm:h-[78svh] sm:min-h-[520px]">
                  {!frameLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center bg-[var(--bg-subtle)] text-xs text-[var(--subtle)]"
                    >
                      Loading resume preview…
                    </div>
                  )}
                  <iframe
                    src={PREVIEW_URL}
                    title="Tushal Anand’s resume"
                    allowFullScreen
                    onLoad={() => setFrameLoaded(true)}
                    className="relative z-10 h-full w-full border-0 bg-white"
                  />
                </div>
              </m.div>
            ) : (
              <m.div
                key="summary"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="space-y-7 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-[0_14px_38px_-24px_rgba(20,20,19,0.18)] dark:shadow-[0_14px_38px_-24px_rgba(0,0,0,0.75)] sm:p-8 print:border-0 print:bg-white print:p-0 print:shadow-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--muted-foreground)] sm:text-[11.5px]">
                    <span>tushalanand4@gmail.com</span>
                    <span aria-hidden="true" className="hidden sm:inline">·</span>
                    <span>github.com/pandeYtushal</span>
                    <span aria-hidden="true" className="hidden sm:inline">·</span>
                    <span>tushal.site</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="icon-chip min-h-[30px] px-2.5 text-[11.5px] print:hidden"
                  >
                    <Printer size={12} aria-hidden="true" />
                    <span>Print</span>
                  </button>
                </div>

                {/* Experience */}
                <section className="space-y-4">
                  <h2 className="section-heading uppercase tracking-wider text-[var(--subtle)]">
                    Experience
                  </h2>
                  <div className="space-y-5">
                    {EXPERIENCE_SUMMARY.map((role) => (
                      <div key={role.company} className="space-y-1.5">
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                          <p className="font-display text-[15px] font-semibold text-[var(--text)]">
                            {role.company}{" "}
                            <span className="block font-sans text-[13px] font-normal text-[var(--muted-foreground)] sm:inline">
                              <span className="hidden sm:inline">· </span>
                              {role.role}
                            </span>
                          </p>
                          <span className="font-mono text-[11px] text-[var(--subtle)]">
                            {role.period}
                          </span>
                        </div>
                        <ul className="list-disc space-y-1 pl-4 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                          {role.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="space-y-2 border-t border-[var(--border)] pt-5">
                  <h2 className="section-heading uppercase tracking-wider text-[var(--subtle)]">
                    Education
                  </h2>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-display text-[15px] font-semibold text-[var(--text)]">
                        B.E. Computer Science &amp; Engineering
                      </p>
                      <p className="text-[13px] text-[var(--muted-foreground)]">
                        Chandigarh University, Mohali · DSA, OS, DBMS, CN
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--subtle)]">
                      2022 — 2026
                    </span>
                  </div>
                </section>

                {/* Skills */}
                <section className="space-y-2.5 border-t border-[var(--border)] pt-5">
                  <h2 className="section-heading uppercase tracking-wider text-[var(--subtle)]">
                    Skills
                  </h2>
                  <dl className="grid gap-1.5 text-[13px]">
                    {SKILL_GROUPS.map((group) => (
                      <div
                        key={group.label}
                        className="grid gap-1 sm:grid-cols-[8.5rem_1fr]"
                      >
                        <dt className="font-medium text-[var(--text)]">
                          {group.label}
                        </dt>
                        <dd className="text-[var(--muted-foreground)]">
                          {group.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                {/* Achievements */}
                <section className="space-y-2 border-t border-[var(--border)] pt-5">
                  <h2 className="section-heading uppercase tracking-wider text-[var(--subtle)]">
                    Publications &amp; Certifications
                  </h2>
                  <ul className="grid gap-1 text-[13px] text-[var(--muted-foreground)] sm:grid-cols-2">
                    {ACHIEVEMENTS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text)]/50"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </>
  );
}
