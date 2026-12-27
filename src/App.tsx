import { lazy, Suspense, useEffect } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LenisProvider } from "./lib/LenisContext";
import { useLenis } from "./hooks/useLenis";
import BackToTop from "./components/BackToTop";

const Home = lazy(() => import("./pages/Home"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function ScrollToRoute() {
  const location = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (!location.hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      return;
    }

    const targetId = location.hash.slice(1);
    let cancelled = false;
    let attempts = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.getElementById(targetId);
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -16 });
        else el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (attempts < 30) {
        attempts += 1;
        requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
    return () => {
      cancelled = true;
    };
  }, [location.pathname, location.hash, lenis]);

  return null;
}

function RouteContent() {
  return (
    <Suspense fallback={<div className="route-loading" aria-label="Loading page" />}>
      <ScrollToRoute />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <LenisProvider>
          <div className="site-shell">
            <RouteContent />
            <BackToTop />
          </div>
        </LenisProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
