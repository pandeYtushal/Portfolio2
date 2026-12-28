import { Link } from "react-router-dom";
import { BlocksAvatar } from "@winkfold/avatars/blocks";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { useSEO, BASE_URL } from "../hooks/useSEO";
import { NOT_FOUND_AVATAR } from "../lib/avatars";

export default function NotFoundPage() {
  useSEO({
    title: "Page not found — Tushal Anand",
    description: "This page does not exist.",
    canonical: `${BASE_URL}/404`,
    noindex: true,
  });

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-narrow flex min-h-[72svh] flex-col items-start justify-center gap-5 py-20"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1">
            <BlocksAvatar
              avatar={NOT_FOUND_AVATAR.id}
              size={46}
              shape="auto"
              colors={NOT_FOUND_AVATAR.colors}
              motion="auto"
              embedStyles={false}
              interactive
            />
          </div>
          <span className="font-mono text-xs text-[var(--subtle)]">404</span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Page not found
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            This route doesn’t exist. Head back home to continue exploring.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/" className="icon-chip icon-chip-primary">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <ThemeToggle />
        </div>
      </main>
      <Footer />
    </>
  );
}
