import {
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  Coffee,
} from 'lucide-react';
import { SUBJECTS } from './SubjectSwitcher';

export default function LandingPage({
  allGuidesCount,
  totalQuizCount,
  completedCount,
  onOpenWorkspace,
  onOpenFinder,
  onSelectSubject,
}) {
  const featureCards = [
    {
      icon: BookOpen,
      title: 'Theory + Real Code',
      subtitle: `${allGuidesCount} guides across Java, C, DSA & Spring`,
      onClick: onOpenWorkspace,
    },
    {
      icon: Compass,
      title: 'Approach Finder',
      subtitle: 'Problem clue to Data Structure & Template',
      onClick: onOpenFinder,
    },
    {
      icon: GitBranch,
      title: 'Visuals & Active Recall',
      subtitle: `${totalQuizCount} questions & 167 inline diagrams`,
      onClick: () => onSelectSubject('data-structures'),
    },
  ];

  return (
    <div className="mx-auto max-w-[1160px] px-4 pt-6 pb-10 sm:px-6 lg:pt-8">
      {/* Centered Sketch Editorial Hero */}
      <section className="flex flex-col items-center text-center">
        <div className="w-full max-w-[740px]">
          <img
            src="/hero-sketch.jpg"
            alt="DevBook Java, C, and DSA hand-drawn ink sketch"
            className="mx-auto w-full h-auto select-none mix-blend-multiply dark:invert dark:mix-blend-screen"
          />
        </div>

        <h1 className="mt-3 max-w-2xl text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--foreground)] sm:text-[32px]">
          Creating visual intuition for the code in all of us.
        </h1>

        <p className="mt-2.5 max-w-xl text-[14px] leading-[1.6] text-[var(--muted-foreground)] sm:text-[15px]">
          Complete Java 27, C, Spring Boot &amp; DSA notes. {allGuidesCount} structured topics, {totalQuizCount} active-recall questions, and an interactive Approach Finder.
        </p>

        {/* Sketch-Style CTA Row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onSelectSubject('java-all')}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--foreground)] bg-[var(--card)] px-4 text-[13px] font-medium text-[var(--foreground)] shadow-[0_2px_0_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Coffee size={15} strokeWidth={1.75} />
            Java 27 Track
          </button>

          <button
            type="button"
            onClick={onOpenFinder}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--foreground)] bg-[var(--card)] px-4 text-[13px] font-medium text-[var(--foreground)] shadow-[0_2px_0_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Compass size={15} strokeWidth={1.75} />
            Approach Finder
          </button>

          <button
            type="button"
            onClick={onOpenWorkspace}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--foreground)] bg-[var(--foreground)] px-5 text-[13px] font-medium text-[var(--background)] shadow-[0_2px_0_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Start Learning
            <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>

        {/* 3 Sketch Feature Cards */}
        <div className="mt-9 grid w-full max-w-[920px] gap-4 sm:grid-cols-3">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.onClick}
                className="flex items-center gap-3.5 rounded-[14px] border-[1.5px] border-[var(--foreground)]/85 bg-[var(--card)] px-4 py-3.5 text-left shadow-[0_3px_0_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--foreground)]/25 bg-[var(--muted)] text-[var(--foreground)]">
                  <Icon size={18} strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[var(--foreground)]">
                    {card.title}
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-[var(--muted-foreground)]">
                    {card.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tracks / Subjects Strip */}
      <section className="mt-14 border-t border-[var(--border)] pt-9">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-semibold text-[var(--foreground)]">
              Subjects inside DevBook
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
              Switch between focused engineering tracks anytime · {completedCount} completed by you
            </p>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {SUBJECTS.map((sub, idx) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => onSelectSubject(sub.id)}
              className="flex flex-col justify-between rounded-[12px] border-[1.5px] border-[var(--foreground)]/70 bg-[var(--card)] p-4 text-left shadow-[0_2px_0_var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <div>
                <div className="font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-1.5 text-[14px] font-semibold text-[var(--foreground)]">
                  {sub.name}
                </h3>
                <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">
                  {sub.subtitle}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--accent)]">
                <span>Open track</span>
                <ArrowRight size={13} strokeWidth={1.75} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Minimal Sketch Ground Footer */}
      <footer className="mt-12 pt-4 text-center">
        <svg
          viewBox="0 0 920 34"
          className="mx-auto w-full max-w-[920px] text-[var(--foreground)]/60"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 28 Q 230 25, 460 28 T 910 28"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M95 28 L95 14 M95 19 L89 15 M95 21 L101 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M120 28 L117 21 M120 28 L123 22" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M780 28 L780 12 M780 18 L774 14 M780 20 L786 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M808 28 L805 22 M808 28 L811 21" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
        <p className="mt-2 text-[12px] text-[var(--subtle-foreground)]">
          DevBook by Prerit · No subscription required · Visual &amp; Interactive Learning · From Basics to System Design
        </p>
      </footer>
    </div>
  );
}
