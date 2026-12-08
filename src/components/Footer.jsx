import { ArrowUp, ArrowUpRight, BookOpen, Code2, Compass, Home } from 'lucide-react';
import { SUBJECTS } from './SubjectSwitcher';

export default function Footer({
  totalTopics,
  totalQuizCount,
  completedCount,
  onSelectSubject,
  onOpenOverview,
  onOpenFinder,
  onGoHome,
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-[1.5px] border-[var(--ink)] bg-[var(--card)]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Live Progress Summary */}
          <div className="sm:col-span-2 lg:col-span-5">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-baseline gap-2 text-left cursor-pointer"
            >
              <span className="font-display text-[20px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                DevBook
              </span>
              <span className="font-mono text-[12px] text-[var(--subtle-foreground)]">
                by Prerit
              </span>
            </button>

            <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
              A tactile engineering notebook built for deep understanding and active recall across Java 27, C, Spring Boot, and GATE 2027 DSA.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11.5px] tabular-nums">
              <span className="rounded-full border border-[var(--ink)] bg-[var(--muted)] px-3 py-1 text-[var(--foreground)]">
                {totalTopics} topics
              </span>
              <span className="rounded-full border border-[var(--ink)] bg-[var(--muted)] px-3 py-1 text-[var(--foreground)]">
                {totalQuizCount} questions
              </span>
              <span className="rounded-full border border-[var(--ink)] bg-[var(--accent-soft)] px-3 py-1 font-medium text-[var(--accent)]">
                {completedCount} completed
              </span>
            </div>
          </div>

          {/* Learning Tracks */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--subtle-foreground)]">
              Learning Tracks
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {SUBJECTS.map((sub) => (
                <li key={sub.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSubject(sub.id)}
                    className="group inline-flex items-center gap-1.5 text-left text-[13.5px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                  >
                    <BookOpen
                      size={13}
                      strokeWidth={1.75}
                      className="shrink-0 text-[var(--subtle-foreground)] transition-colors group-hover:text-[var(--accent)]"
                    />
                    <span>{sub.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Workspace & Resources */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--subtle-foreground)]">
              Workspace &amp; Links
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <button
                  type="button"
                  onClick={onOpenOverview}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <Home size={13} strokeWidth={1.75} className="text-[var(--subtle-foreground)]" />
                  <span>Track Overview</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenFinder}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <Compass size={13} strokeWidth={1.75} className="text-[var(--accent)]" />
                  <span>Approach Finder</span>
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/preritkrsingh/DevBook-by-Prerit"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)]"
                >
                  <Code2 size={13} strokeWidth={1.75} className="text-[var(--subtle-foreground)]" />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={12} strokeWidth={1.75} />
                </a>
              </li>
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-5 inline-flex h-8 items-center gap-1.5 tactile-pill bg-[var(--card)] px-3.5 text-[12px] font-medium text-[var(--foreground)] cursor-pointer"
            >
              <ArrowUp size={13} strokeWidth={1.75} />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        {/* Bottom Legal / Status Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--divider)] pt-5 text-[12px] text-[var(--subtle-foreground)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[var(--foreground)]">DevBook by Prerit</span>
            <span>·</span>
            <span>Built for focused engineering study</span>
          </div>
          <div className="font-mono text-[11px] tabular-nums">
            Local progress saved automatically in browser
          </div>
        </div>
      </div>
    </footer>
  );
}
