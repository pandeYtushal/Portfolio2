import { useState } from "react";
import { m } from "motion/react";
import { BlocksAvatar, BlocksAvatarGroup } from "@winkfold/avatars/blocks";
import { Award, GraduationCap, RefreshCw } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";
import { AUTHOR_AVATAR, AUTHOR_COLORS, AVATAR_GROUP_ITEMS } from "../lib/avatars";
import SpotlightCard from "./SpotlightCard";

const ACHIEVEMENTS = [
  { label: "Springer Publication", detail: "ICICC-2026 Research Paper" },
  { label: "NPTEL Certified", detail: "IoT, Cloud & Edge ML" },
  { label: "JSProof Certified", detail: "Metacrafters · JavaScript" },
  { label: "Research", detail: "Blockchain & ZK Cryptography" },
];

export default function About() {
  const [useAvatar, setUseAvatar] = useState(false);

  return (
    <section id="about" aria-labelledby="profile-title" className="py-10 sm:py-12">
      <div className="page-col">
        <div className="mb-5 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 id="profile-title" className="section-heading flex items-baseline gap-2.5">
            <span className="section-index">04</span>
            <span>About</span>
          </h2>
        </div>

        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="space-y-6"
        >
          <p className="max-w-[60ch] text-[15px] leading-[1.7] text-[var(--muted-foreground)]">
            I started with{" "}
            <span className="font-medium text-[var(--text)]">C and C++</span>{" "}
            and still like tracing what happens between a click and the screen
            changing. For Pulse, that meant following a playback event from
            Windows APIs into React. For Hunter, it meant verifying how a live
            webpage responded before choosing the next step.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Education */}
            <SpotlightCard className="rounded-xl border border-[var(--border-chip)] bg-[var(--bg-subtle)] p-4 shadow-[0_1px_2px_rgba(20,20,19,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:border-[var(--border-hover)] dark:border-white/[0.09] dark:bg-gradient-to-b dark:from-[#151519] dark:to-[#101013] dark:shadow-[0_12px_28px_-18px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.07)] dark:hover:border-white/[0.16]">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text)]">
                <GraduationCap size={14} aria-hidden="true" className="text-[var(--muted-foreground)]" />
                <span>Education</span>
              </div>
              <p className="mt-2.5 font-display text-[14.5px] font-semibold text-[var(--text)]">
                B.E. Computer Science &amp; Engineering
              </p>
              <p className="mt-0.5 text-[12.5px] text-[var(--muted-foreground)]">
                Chandigarh University · Mohali
              </p>
              <p className="mt-2 font-mono text-[11px] text-[var(--subtle)]">
                2022 — 2026 · DSA, OS, DBMS, CN
              </p>
            </SpotlightCard>

            {/* Achievements & Publications */}
            <SpotlightCard className="rounded-xl border border-[var(--border-chip)] bg-[var(--bg-subtle)] p-4 shadow-[0_1px_2px_rgba(20,20,19,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:border-[var(--border-hover)] dark:border-white/[0.09] dark:bg-gradient-to-b dark:from-[#151519] dark:to-[#101013] dark:shadow-[0_12px_28px_-18px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.07)] dark:hover:border-white/[0.16]">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text)]">
                <Award size={14} aria-hidden="true" className="text-[var(--muted-foreground)]" />
                <span>Publications &amp; Certifications</span>
              </div>
              <ul className="mt-2.5 space-y-2 text-[12.5px]">
                {ACHIEVEMENTS.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                  >
                    <span className="font-medium text-[var(--text)]">{item.label}</span>
                    <span className="font-mono text-[10.5px] text-[var(--subtle)] sm:text-right">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setUseAvatar((prev) => !prev)}
                aria-label="Toggle between portrait and Winkfold avatar"
                title="Click to toggle photo / avatar"
                className="group relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_1px_3px_rgba(20,20,19,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--text)] hover:shadow-[0_4px_10px_-3px_rgba(20,20,19,0.2)] active:scale-[0.96]"
              >
                {useAvatar ? (
                  <BlocksAvatar
                    avatar={AUTHOR_AVATAR}
                    size={38}
                    shape="auto"
                    colors={AUTHOR_COLORS}
                    motion="auto"
                    embedStyles={false}
                    interactive
                  />
                ) : (
                  <img
                    src="/avtar-320.webp"
                    width={40}
                    height={40}
                    loading="lazy"
                    alt="Portrait of Tushal Anand"
                    className="h-full w-full object-cover"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center rounded-full bg-black/35 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <RefreshCw size={12} />
                </span>
              </button>
              <span className="text-xs text-[var(--muted-foreground)]">
                Click portrait to switch avatar
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[10.5px] text-[var(--subtle)]">
                Project characters
              </span>
              <div className="rounded-xl border border-transparent p-0.5 dark:border-white/[0.08] dark:bg-white/[0.02]">
                <BlocksAvatarGroup
                  names={AVATAR_GROUP_ITEMS}
                  max={4}
                  size={30}
                  shape="squircle"
                  embedStyles={false}
                  interactive
                  avoidDuplicates
                />
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
