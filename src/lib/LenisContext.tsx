import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { LenisContext } from "../hooks/useLenis";

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;

    function updateScrolling() {
      instance?.destroy();
      instance = preference.matches
        ? null
        : new Lenis({
            lerp: 0.125,
            wheelMultiplier: 1.25,
            touchMultiplier: 1.8,
            smoothWheel: true,
            autoRaf: true,
          });
      setLenis(instance);
    }

    updateScrolling();
    preference.addEventListener("change", updateScrolling);
    return () => {
      preference.removeEventListener("change", updateScrolling);
      instance?.destroy();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
