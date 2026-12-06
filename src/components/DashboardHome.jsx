import { ArrowRight } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export default function DashboardHome({
  subject,
  sections,
  guides,
  completedGuides,
  quizScores,
  srProgress,
  onSelectGuide,
}) {
  const totalTopics = guides.length;
  const completedCount = Object.values(completedGuides).filter(Boolean).length;
  const pct = totalTopics ? Math.round((completedCount / totalTopics) * 100) : 0;

  const quizzesTaken = Object.keys(quizScores).length;
  const avgQuiz =
    quizzesTaken > 0
      ? Math.round(
          (Object.values(quizScores).reduce((sum, q) => sum + q.correct / q.total, 0) /
            quizzesTaken) *
            100
        )
      : null;

  const totalSrChecks = Object.values(srProgress).reduce(
    (sum, days) => sum + (Array.isArray(days) ? days.length : 0),
    0
  );

  const curriculumSections = sections.filter((s) => s.id !== '00_Master_Guides');

  return (
    <div className="space-y-8">
      {/* Calm Editorial Page Header */}
      <div className="border-b border-[var(--border)] pb-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--subtle-foreground)]">
          <span className="font-mono">Active track</span>
          <span>/</span>
          <span className="text-[var(--foreground)]">{subject.name} — {subject.subtitle}</span>
        </div>
        <h1 className="mt-2 text-[28px] font-medium tracking-[-0.02em] text-[var(--foreground)] sm:text-[32px]">
          {subject.name} workspace
        </h1>
        <p className="mt-1.5 max-w-2xl text-[14px] text-[var(--muted-foreground)]">
          {totalTopics} structured guides, self-test quizzes, and 30-day spaced repetition tracking.
        </p>
      </div>

      {/* 3 Compact Stat Cards (Numbers Only, Tabular Figures) */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="text-[13px] text-[var(--subtle-foreground)]">
            Topics completed
          </div>
          <div className="mt-2 flex items-baseline gap-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[var(--foreground)]">
            <span>{completedCount}</span>
            <span className="text-[14px] font-normal text-[var(--subtle-foreground)]">
              / {totalTopics} ({pct}%)
            </span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[13px] text-[var(--subtle-foreground)]">
            Average test score
          </div>
          <div className="mt-2 flex items-baseline gap-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[var(--foreground)]">
            <span>{avgQuiz !== null ? `${avgQuiz}%` : '—'}</span>
            <span className="text-[14px] font-normal text-[var(--subtle-foreground)]">
              {quizzesTaken} taken
            </span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[13px] text-[var(--subtle-foreground)]">
            Revision checkpoints
          </div>
          <div className="mt-2 flex items-baseline gap-2 font-mono text-[28px] font-medium leading-none tabular-nums text-[var(--foreground)]">
            <span>{totalSrChecks}</span>
            <span className="text-[14px] font-normal text-[var(--subtle-foreground)]">
              logged
            </span>
          </div>
        </Card>
      </div>

      {/* Asymmetric Main Workbench: Curriculum Ledger (2/3) + Master References (1/3) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Curriculum Mastery Ledger */}
        <Card className="lg:col-span-8 overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
            <h2 className="text-[14px] font-medium text-[var(--foreground)]">
              Curriculum ledger
            </h2>
            <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
              {curriculumSections.length} parts
            </span>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {curriculumSections.map((sec, idx) => {
              const secDone = sec.guides.filter((g) => completedGuides[g.id]).length;
              const secPct = sec.guides.length
                ? Math.round((secDone / sec.guides.length) * 100)
                : 0;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => sec.guides[0] && onSelectGuide(sec.guides[0].id)}
                  className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
                >
                  <span className="w-6 shrink-0 font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[14px] font-medium text-[var(--foreground)]">
                        {sec.title}
                      </span>
                      <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
                        {secDone}/{sec.guides.length}
                      </span>
                    </div>
                    <Progress value={secPct} className="mt-2" />
                  </div>
                  <ArrowRight size={16} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
                </button>
              );
            })}
          </div>
        </Card>

        {/* Master References Column */}
        <div className="space-y-4 lg:col-span-4">
          <Card className="overflow-hidden">
            <div className="border-b border-[var(--border)] px-5 py-3.5">
              <h2 className="text-[14px] font-medium text-[var(--foreground)]">
                Master references
              </h2>
            </div>
            <div className="divide-y divide-[var(--border)]">
              <button
                type="button"
                onClick={() => onSelectGuide('00_Master_Guides/Java_Language_Complete_Master_Guide')}
                className="flex w-full items-start justify-between gap-3 p-5 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-medium text-[var(--foreground)]">
                      Java Language &amp; JVM
                    </span>
                    <Badge variant="accent">Ref</Badge>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                    JVM internals, OOP, Generics, Streams, JMM, and Virtual Threads.
                  </p>
                </div>
                <ArrowRight size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[var(--subtle-foreground)]" />
              </button>

              <button
                type="button"
                onClick={() => onSelectGuide('00_Master_Guides/Java_for_DSA_Complete_Master_Guide')}
                className="flex w-full items-start justify-between gap-3 p-5 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-medium text-[var(--foreground)]">
                      Java for DSA
                    </span>
                    <Badge variant="accent">Ref</Badge>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                    Fast I/O, bit tricks, overflow rules, Collections, and graph templates.
                  </p>
                </div>
                <ArrowRight size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[var(--subtle-foreground)]" />
              </button>
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-[13px] font-medium text-[var(--foreground)]">
              Platform roadmap
            </div>
            <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
              DevBook by Prerit is structured for multiple engineering books. Java 27 is active; System Design and SQL tracks can be added as new folders.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
