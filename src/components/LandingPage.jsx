import { ArrowRight, Coffee } from 'lucide-react';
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
      {/* Main Storybook-Zine Paper Wrapper */}
      <div className="sketch-radius border-[2.5px] border-[var(--ink-border)] bg-[var(--card)] p-6 shadow-[6px_6px_0px_0px_var(--ink-shadow)] sm:p-10">
        {/* Notebook Spiral / Margin Header Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[var(--ink-border)]/35 pb-4">
          <div className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--muted-foreground)]">
            <span className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-[var(--ink-border)] bg-[var(--accent)]" />
            <span className="font-semibold text-[var(--foreground)]">DEVBOOK ZINE · VOL. 27</span>
            <span>/</span>
            <span>JAVA · C · DSA · SPRING BOOT</span>
          </div>
          <div className="font-mono text-[11px] text-[var(--subtle-foreground)]">
            HAND-CRAFTED STUDY NOTEBOOK
          </div>
        </div>

        {/* Asymmetric Editorial Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="font-serif-editorial text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--foreground)] sm:text-[46px]">
              Creating visual intuition for the code in all of us.
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
              A hand-inked engineering notebook for software fundamentals, C pointers, Spring Boot, and DSA. Read clear notes, inspect diagrams, and test yourself with active recall.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button onClick={onOpenWorkspace} className="h-11 px-5 text-[14px]">
                Start Learning
                <ArrowRight size={16} strokeWidth={2} />
              </Button>
              <Button
                variant="secondary"
                onClick={onOpenFinder}
                className="h-11 px-4 text-[14px]"
              >
                <SketchCompassIcon className="h-5 w-5" />
                Approach Finder
              </Button>
              <Button
                variant="outline"
                onClick={() => onSelectSubject('java-all')}
                className="h-11 px-4 text-[14px]"
              >
                <Coffee size={15} strokeWidth={2} />
                Java 27
              </Button>
            </div>

            {/* Hand-Inked Tabular Metrics */}
            <div className="mt-9 grid grid-cols-3 gap-3 border-t-2 border-dashed border-[var(--ink-border)]/30 pt-6">
              <div className="sketch-radius-sm border-[1.5px] border-[var(--ink-border)] bg-[var(--background)] px-3 py-2.5">
                <div className="font-mono text-[20px] font-semibold tabular-nums text-[var(--foreground)]">
                  {allGuidesCount}
                </div>
                <div className="font-mono text-[11px] text-[var(--subtle-foreground)]">
                  Topics
                </div>
              </div>
              <div className="sketch-radius-sm border-[1.5px] border-[var(--ink-border)] bg-[var(--background)] px-3 py-2.5">
                <div className="font-mono text-[20px] font-semibold tabular-nums text-[var(--foreground)]">
                  {totalQuizCount}
                </div>
                <div className="font-mono text-[11px] text-[var(--subtle-foreground)]">
                  Questions
                </div>
              </div>
              <div className="sketch-radius-sm border-[1.5px] border-[var(--ink-border)] bg-[var(--accent-soft)] px-3 py-2.5">
                <div className="font-mono text-[20px] font-semibold tabular-nums text-[var(--foreground)]">
                  {completedCount}
                </div>
                <div className="font-mono text-[11px] text-[var(--foreground)]/80">
                  Completed
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sketch-Framed Learning Loop Diagram */}
          <div className="lg:col-span-7">
            <div className="sketch-radius border-2 border-[var(--ink-border)] bg-[var(--background)] p-3 shadow-[4px_4px_0px_0px_var(--ink-shadow)]">
              <LearningLoopDiagram />
            </div>
          </div>
        </section>

        {/* 3 Hand-Inked Feature Cards */}
        <section className="mt-12 grid gap-4 sm:grid-cols-3">
          {featureCards.map((card) => {
            const Icon = card.Icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.onClick}
                className="sketch-radius flex items-center gap-3.5 border-2 border-[var(--ink-border)] bg-[var(--background)] px-4 py-4 text-left shadow-[4px_4px_0px_0px_var(--ink-shadow)] transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[var(--card)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
              >
                <div className="sketch-radius-sm flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[var(--ink-border)] bg-[var(--card)] text-[var(--foreground)]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif-editorial text-[15px] font-semibold text-[var(--foreground)]">
                    {card.title}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11.5px] text-[var(--muted-foreground)]">
                    {card.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* Tracks / Subjects Section */}
        <section className="mt-12 border-t-2 border-dashed border-[var(--ink-border)]/35 pt-9">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-serif-editorial text-[22px] font-semibold text-[var(--foreground)]">
                Subjects inside DevBook
              </h2>
              <p className="mt-0.5 font-mono text-[12px] text-[var(--muted-foreground)]">
                Pick a track to open its notebook &amp; practice tests.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUBJECTS.map((sub, idx) => (
              <Card
                key={sub.id}
                onClick={() => onSelectSubject(sub.id)}
                className="flex flex-col justify-between bg-[var(--background)] p-5 transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-[var(--card)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
              >
                <div>
                  <div className="font-mono text-[11px] font-semibold tabular-nums text-[var(--subtle-foreground)]">
                    CHAPTER {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-serif-editorial mt-2 text-[17px] font-semibold text-[var(--foreground)]">
                    {sub.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--muted-foreground)]">
                    {sub.subtitle}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] font-semibold text-[var(--foreground)]">
                  <span className="border-b-2 border-[var(--accent)]">Open subject</span>
                  <ArrowRight size={14} strokeWidth={2} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Hand-Drawn Ground Strip Footer */}
        <footer className="mt-10 pt-2 text-center">
          <svg
            viewBox="0 0 920 30"
            className="mx-auto w-full max-w-[920px] text-[var(--ink-border)]/65"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 24 Q 230 21, 460 24 T 910 24"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path d="M95 24 L95 10 M95 15 L89 11 M95 17 L101 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M120 24 L117 17 M120 24 L123 18" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M780 24 L780 9 M780 15 L774 11 M780 17 L786 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M808 24 L805 18 M808 24 L811 17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <p className="mt-2 font-mono text-[11.5px] text-[var(--subtle-foreground)]">
            DevBook by Prerit · Hand-Inked Visual Notes · Java 27, C, DSA &amp; Spring Boot
          </p>
        </footer>
      </div>
    </div>
  );
}
