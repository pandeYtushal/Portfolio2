import type { Transition } from "motion/react";

export const SPRINGS = {
  ui: { type: "spring", stiffness: 180, damping: 28, mass: 0.85 },
} as const satisfies Record<string, Transition>;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT = { once: true, amount: "some" } as const;
