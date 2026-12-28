import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface PageHeaderProps {
  backTo?: string;
  backLabel?: string;
  narrow?: boolean;
}

export default function PageHeader({
  backTo = "/",
  backLabel = "Home",
  narrow = false,
}: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)]/60 bg-[var(--bg)]/85 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:static sm:border-b-0 sm:bg-transparent sm:pt-5 sm:pb-2 sm:backdrop-blur-none">
      <div className={`${narrow ? "page-narrow" : "page-col"} flex items-center justify-between gap-3`}>
        <Link to={backTo} className="icon-chip min-h-[40px] px-3.5 text-xs sm:min-h-[36px]">
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <ThemeToggle className="h-10 w-10 sm:h-9 sm:w-9" />
      </div>
    </header>
  );
}
