import { m, useScroll, useSpring } from "motion/react";

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
    restDelta: 0.0005,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#141413]/75 dark:bg-white/75"
    />
  );
}
