import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { SUBJECTS } from './SubjectSwitcher';
import LearningLoopDiagram from './LearningLoopDiagram';

export default function LandingPage({
  allGuidesCount,
  totalQuizCount,
  completedCount,
  onOpenWorkspace,
  onSelectSubject,
}) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
      {/* Asymmetric Split Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-[12px] text-[var(--subtle-foreground)]">
            <span>DevBook by Prerit</span>
            <span>/</span>
            <span className="text-[var(--accent)]">Java 27 active</span>
          </div>

          <h1 className="text-[36px] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--foreground)] sm:text-[48px]">
            Engineering notes built for recall, not skimming
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
            A calm study workspace for backend engineering and DSA. Read structured guides, test yourself with 440 active-recall questions, and log 30-day spaced repetition.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={onOpenWorkspace} className="h-11 px-5 text-[14px]">
              Open workspace
              <ArrowRight size={16} strokeWidth={1.5} />
            </Button>
            <Button
              variant="secondary"
              onClick={() => onSelectSubject('programming-in-c')}
              className="h-11 px-5 text-[14px]"
            >
              Programming in C (GATE 2027)
            </Button>
          </div>

          {/* Quiet Tabular Metrics */}
          <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-[var(--border)] pt-6">
            <div>
              <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--foreground)]">
                {allGuidesCount}
              </div>
              <div className="text-[12px] text-[var(--subtle-foreground)]">
                Study guides
              </div>
            </div>
            <div>
              <div className="font-mono text-[22px] font-medium tabular-nums text-[var(--foreground)]">
                {totalQuizCount}
              </div>
              <div className="text-[12px] text-[var(--subtle-foreground)]">
                Self-test questions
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

        {/* Right: Learning Loop Diagram (diagram-design skill) */}
        <div className="lg:col-span-7">
          <LearningLoopDiagram />
        </div>
      </section>

      {/* Tracks / Subjects Section */}
      <section className="mt-20 border-t border-[var(--border)] pt-12">
        <div className="mb-6">
          <h2 className="text-[20px] font-medium text-[var(--foreground)]">
            Tracks inside DevBook
          </h2>
          <p className="mt-1 text-[14px] text-[var(--muted-foreground)]">
            Switch between focused skill tracks or study the full Java 27 curriculum.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SUBJECTS.map((sub, idx) => (
            <Card
              key={sub.id}
              onClick={() => onSelectSubject(sub.id)}
              className="flex flex-col justify-between p-5 transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
            >
              <div>
                <div className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-2 text-[15px] font-medium text-[var(--foreground)]">
                  {sub.name}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                  {sub.subtitle}
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--accent)]">
                <span>Open track</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
