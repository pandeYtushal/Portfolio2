import { lazy, Suspense, useEffect } from "react";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  MotionConfig,
  m,
} from "motion/react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LenisProvider } from "./lib/LenisContext";
import { ToastProvider } from "./lib/ToastContext";
import { ThemeProvider } from "./lib/ThemeContext";
import { useLenis } from "./hooks/useLenis";
import { EASE_OUT } from "./lib/motion";
import BackToTop from "./components/BackToTop";

const Home = lazy(() => import("./pages/Home"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const WritingPage = lazy(() => import("./pages/WritingPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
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
  const location = useLocation();

  return (
    <Suspense fallback={<div className="route-loading" aria-label="Loading page" />}>
      <ScrollToRoute />
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/writing" element={<WritingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/project/:id" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </m.div>
      </AnimatePresence>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ThemeProvider>
          <LenisProvider>
            <ToastProvider>
              <div className="site-shell">
                <RouteContent />
                <BackToTop />
              </div>
            </ToastProvider>
          </LenisProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
