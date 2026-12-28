import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check } from "lucide-react";
import { ToastContext } from "../hooks/useToast";
import { EASE_OUT } from "./motion";

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((next: string) => {
    setMessage(next);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setMessage(null), 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4"
      >
        <AnimatePresence>
          {message && (
            <m.div
              key={message}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-[#2b2b27] bg-[#141413] px-3.5 py-2 font-mono text-[11.5px] text-white shadow-[0_12px_32px_-10px_rgba(20,20,19,0.45)] dark:border-white/20 dark:bg-[#f4f4f5] dark:text-[#09090b] dark:shadow-[0_12px_34px_-10px_rgba(0,0,0,0.85)]"
            >
              <Check size={13} aria-hidden="true" className="text-emerald-400 dark:text-emerald-600" />
              <span>{message}</span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
