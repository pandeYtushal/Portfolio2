import { useState } from "react";
import { m } from "motion/react";
import { BlocksAvatar, BlocksAvatarGroup } from "@winkfold/avatars/blocks";
import { RefreshCw } from "lucide-react";
import { EASE_OUT, VIEWPORT } from "../lib/motion";
import { AUTHOR_AVATAR, AUTHOR_COLORS, AVATAR_GROUP_ITEMS } from "../lib/avatars";

const ACHIEVEMENTS = [
  { label: "Springer Publication", detail: "ICICC-2026 Research Paper" },
  { label: "NPTEL Certified", detail: "IoT, Cloud & Edge ML" },
  { label: "JSProof Certified", detail: "Metacrafters · JavaScript" },
  { label: "Research", detail: "Blockchain & ZK Cryptography" },
];

export default function About() {
  const [useAvatar, setUseAvatar] = useState(false);

  return (
    <section id="about" aria-labelledby="profile-title" className="py-9 sm:py-20">
      <div className="page-col">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="grid gap-8 border-t border-[var(--border)] pt-9 sm:pt-12 lg:grid-cols-12 lg:gap-12"
        >
          {/* Bio and avatar switcher */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="section-eyebrow">Background</p>
              <h2 id="profile-title" className="section-heading">
                About &amp; credentials
              </h2>
              <p className="max-w-[46ch] text-[15px] leading-[1.7] text-[var(--muted-foreground)]">
                I started with{" "}
                <span className="font-medium text-[var(--text)]">C and C++</span>{" "}
                and still like tracing what happens between a click and the screen
                changing. For Pulse, that meant following a playback event from
                Windows APIs into React. For Hunter, it meant verifying how a live
                webpage responded before choosing the next step.
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setUseAvatar((prev) => !prev)}
                  aria-label="Toggle between portrait and Winkfold avatar"
                  title="Click to toggle photo / avatar"
                  className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-10 sm:w-10"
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
                    className="pointer-events-none absolute inset-0 grid place-items-center rounded-full bg-black/40 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  >
                    <RefreshCw size={12} />
                  </span>
                </button>
                <span className="truncate text-[12px] text-[var(--muted-foreground)]">
                  <span className="sm:hidden">Switch avatar</span>
                  <span className="hidden sm:inline">Click portrait to switch avatar</span>
                </span>
              </div>

              <div className="shrink-0">
                <BlocksAvatarGroup
                  names={AVATAR_GROUP_ITEMS}
                  max={4}
                  size={28}
                  shape="squircle"
                  embedStyles={false}
                  interactive
                  avoidDuplicates
                />
              </div>
            </div>
          </div>

          {/* Education and credentials */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3 border-b border-[var(--border)] pb-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--subtle)]">
                Education
              </p>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    B.E. Computer Science &amp; Engineering
                  </h3>
                  <p className="mt-0.5 text-[14px] text-[var(--muted-foreground)]">
                    Chandigarh University · Mohali, India
                  </p>
                </div>
                <span className="font-mono text-[12px] tabular-nums text-[var(--subtle)]">
                  2022 — 2026
                </span>
              </div>
              <p className="font-mono text-[11.5px] text-[var(--muted-foreground)]">
                DSA · Operating Systems · DBMS · Computer Networks
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--subtle)]">
                Publications &amp; Certifications
              </p>
              <ul className="divide-y divide-[var(--border)]">
                {ACHIEVEMENTS.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col gap-0.5 py-3 text-[14px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="font-medium text-[var(--text)]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11.5px] text-[var(--subtle)] sm:text-right">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
