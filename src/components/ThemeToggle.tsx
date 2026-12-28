import { AnimatePresence, m } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { EASE_OUT } from "../lib/motion";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`group inline-grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--border-chip)] bg-[var(--bg-subtle)]/80 text-[var(--muted-foreground)] backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text)] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:border-white/[0.1] dark:bg-white/[0.035] dark:hover:border-white/[0.22] dark:hover:bg-white/[0.08] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={theme}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="grid place-items-center"
        >
          {isDark ? (
            <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
