import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { SUBJECTS } from './SubjectSwitcher';
import LearningLoopDiagram from './LearningLoopDiagram';
import {
  SketchBookIcon,
  SketchCompassIcon,
  SketchTreeIcon,
} from './SketchIcons';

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
      Icon: SketchBookIcon,
      title: 'Theory + Real Code',
      subtitle: `${allGuidesCount} guides across Java, C, DSA & Spring`,
      onClick: onOpenWorkspace,
    },
    {
      Icon: SketchCompassIcon,
      title: 'Approach Finder',
      subtitle: 'Problem clue to Data Structure & Template',
      onClick: onOpenFinder,
    },
    {
      Icon: SketchTreeIcon,
      title: 'Visuals & Active Recall',
      subtitle: `${totalQuizCount} questions & 167 inline diagrams`,
      onClick: () => onSelectSubject('data-structures'),
    },
  ];

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:py-10">
      {/* Main Notebook Paper Container */}
      <div className="rounded-[16px] border-[1.5px] border-[var(--ink-border)] bg-[var(--card)] p-6 shadow-[var(--shadow-card)] sm:p-10">
        {/* Quiet Notebook Header Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--muted-foreground)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="font-medium text-[var(--foreground)]">DevBook by Prerit</span>
            <span>/</span>
            <span>Java 27 · C · DSA · Spring Boot</span>
          </div>
          <div className="font-mono text-[12px] text-[var(--subtle-foreground)]">
            {allGuidesCount} topics · {totalQuizCount} questions
          </div>
        </div>

        {/* Asymmetric Editorial Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="font-serif-editorial text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--foreground)] sm:text-[44px]">
              Creating visual intuition for the code in all of us
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[var(--muted-foreground)]">
              A focused engineering notebook for Java 27, C pointers, Spring Boot, and DSA. Read clear explanations, inspect diagrams, and test yourself with active recall.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button onClick={onOpenWorkspace} className="h-10 px-5 text-[14px]">
                Start learning
                <ArrowRight size={16} strokeWidth={1.75} />
              </Button>
              <Button
                variant="secondary"
                onClick={onOpenFinder}
                className="h-10 px-4 text-[14px]"
              >
                <SketchCompassIcon className="h-4 w-4" />
                Approach Finder
              </Button>
            </div>

            {/* Tabular Metrics */}
            <div className="mt-9 flex flex-wrap items-center gap-8 border-t border-[var(--border)] pt-6">
              <div>
                <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--foreground)]">
                  {allGuidesCount}
                </div>
                <div className="text-[12px] text-[var(--subtle-foreground)]">
                  Topics
                </div>
              </div>
              <div>
                <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--foreground)]">
                  {totalQuizCount}
                </div>
                <div className="text-[12px] text-[var(--subtle-foreground)]">
                  Practice questions
                </div>
              </div>
              <div>
                <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--foreground)]">
                  {completedCount}
                </div>
                <div className="text-[12px] text-[var(--subtle-foreground)]">
                  Completed by you
                </div>
              </div>
            </div>
          </div>

          {/* Right: Learning Loop Visual */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] border-[1.5px] border-[var(--ink-border)] bg-[var(--background)] p-3 shadow-[var(--shadow-card)]">
              <LearningLoopDiagram />
            </div>
          </div>
        </section>

        {/* 3 Feature Cards */}
        <section className="mt-12 grid gap-4 sm:grid-cols-3">
          {featureCards.map((card) => {
            const Icon = card.Icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.onClick}
                className="flex items-center gap-3.5 rounded-[12px] border-[1.5px] border-[var(--ink-border)] bg-[var(--background)] p-4 text-left shadow-[var(--shadow-btn)] transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif-editorial text-[15px] font-semibold text-[var(--foreground)]">
                    {card.title}
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-[var(--muted-foreground)]">
                    {card.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Tracks / Subjects Section */}
        <section className="mt-12 border-t border-[var(--border)] pt-9">
          <div className="mb-5">
            <h2 className="font-serif-editorial text-[22px] font-semibold text-[var(--foreground)]">
              Subjects inside DevBook
            </h2>
            <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
              Pick a track to open its notebook and practice tests
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUBJECTS.map((sub, idx) => (
              <Card
                key={sub.id}
                onClick={() => onSelectSubject(sub.id)}
                className="flex flex-col justify-between bg-[var(--background)] p-5 transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
              >
                <div>
                  <div className="font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-serif-editorial mt-2 text-[17px] font-semibold text-[var(--foreground)]">
                    {sub.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--muted-foreground)]">
                    {sub.subtitle}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--accent)]">
                  <span>Open subject</span>
                  <ArrowRight size={14} strokeWidth={1.5} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Hand-Drawn Ground Strip Footer */}
        <footer className="mt-10 pt-2 text-center">
          <svg
            viewBox="0 0 920 28"
            className="mx-auto w-full max-w-[920px] text-[var(--subtle-foreground)]/50"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 22 Q 230 19, 460 22 T 910 22"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path d="M95 22 L95 10 M95 15 L89 11 M95 17 L101 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M780 22 L780 9 M780 15 L774 11 M780 17 L786 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <p className="mt-2 font-mono text-[11.5px] text-[var(--subtle-foreground)]">
            DevBook by Prerit · Visual Notes &amp; Active Recall · Java 27, C, DSA &amp; Spring Boot
          </p>
        </footer>
      </div>
    </div>
  );
}
