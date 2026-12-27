import { useState } from "react";
import { m, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "../hooks/useLenis";

export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(() => window.scrollY > 320);
  const reduce = useReducedMotion();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 320));

  function returnToTop() {
    if (lenis) lenis.scrollTo(0, { immediate: !!reduce, duration: 0.6 });
    else window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
  }

  return (
    <button
      type="button"
      className="scroll-return"
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Back to top"
      title="Back to top"
      onClick={returnToTop}
    >
      <svg className="scroll-return-ring" viewBox="0 0 48 48" aria-hidden="true">
        <m.circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          transform="rotate(-90 24 24)"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
