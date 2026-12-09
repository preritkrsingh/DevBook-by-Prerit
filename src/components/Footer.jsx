import { ArrowUp, ArrowUpRight, Compass, Home } from 'lucide-react';

export default function Footer({
  totalTopics,
  totalQuizCount,
  completedCount,
  onOpenOverview,
  onOpenFinder,
  onGoHome,
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-[1.5px] border-[var(--ink)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 text-[12px] text-[var(--subtle-foreground)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={onGoHome}
            className="font-display text-[13.5px] font-bold text-[var(--foreground)] hover:text-[var(--accent)] cursor-pointer"
          >
            DevBook by Prerit
          </button>
          <span>·</span>
          <span className="font-mono text-[11px] tabular-nums">
            {totalTopics} topics · {totalQuizCount} q · {completedCount} done
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex items-center gap-1 font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <Home size={12} strokeWidth={1.75} />
            <span>Overview</span>
          </button>
          <button
            type="button"
            onClick={onOpenFinder}
            className="inline-flex items-center gap-1 font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <Compass size={12} strokeWidth={1.75} className="text-[var(--accent)]" />
            <span>Approach Finder</span>
          </button>
          <a
            href="https://github.com/preritkrsingh/DevBook-by-Prerit"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <span>GitHub</span>
            <ArrowUpRight size={12} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-7 items-center gap-1 tactile-pill bg-[var(--card)] px-2.5 text-[11.5px] font-medium text-[var(--foreground)] cursor-pointer"
          >
            <ArrowUp size={12} strokeWidth={1.75} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
