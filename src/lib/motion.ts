import type { Transition, Variants } from "motion/react";

export const SPRINGS = {
  snap: { type: "spring", stiffness: 260, damping: 32, mass: 0.8 },
  ui: { type: "spring", stiffness: 180, damping: 28, mass: 0.85 },
  gentle: { type: "spring", stiffness: 110, damping: 26, mass: 0.9 },
  lively: { type: "spring", stiffness: 220, damping: 24, mass: 0.8 },
} as const satisfies Record<string, Transition>;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT = { once: true, amount: "some" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};
