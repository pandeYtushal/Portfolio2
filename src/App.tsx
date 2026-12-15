import { lazy, Suspense, useEffect } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LenisProvider } from "./lib/LenisContext";
import { useLenis } from "./hooks/useLenis";
import BackToTop from "./components/BackToTop";
import CommandPalette from "./components/CommandPalette";


const Home = lazy(() => import("./pages/Home"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function ScrollToRoute() {
  const location = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        if (lenis) lenis.scrollTo(el);
        else el.scrollIntoView();
      }
    } else {
      window.scrollTo(0, 0);
    }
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
          <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a>
            <RouteContent />
            
            <BackToTop />
            <CommandPalette />
          </div>
        </LenisProvider>
      </LazyMotion>
    </MotionConfig>
  );
}


