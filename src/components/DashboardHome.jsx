import { ArrowRight, Compass } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export default function DashboardHome({
  subject,
  sections,
  guides,
  completedGuides,
  quizScores,
  onSelectGuide,
}) {
  const totalTopics = guides.length;
  const completedCount = guides.filter((g) => Boolean(completedGuides[g.id])).length;
  const pct = totalTopics ? Math.round((completedCount / totalTopics) * 100) : 0;

  const subjectQuizScores = guides.map((g) => quizScores[g.id]).filter(Boolean);
  const quizzesTaken = subjectQuizScores.length;
  const avgQuiz =
    quizzesTaken > 0
      ? Math.round(
          (subjectQuizScores.reduce((sum, q) => sum + q.correct / q.total, 0) /
            quizzesTaken) *
            100
        )
      : null;

  const curriculumSections = sections.filter((s) => s.id !== '00_Master_Guides');
  const coreRefs = sections.find((s) => s.id === '00_Master_Guides')?.guides || [];

  return (
    <div className="space-y-8">
      {/* Hand-Inked Editorial Page Header */}
      <div className="border-b-2 border-dashed border-[var(--ink-border)]/35 pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[var(--subtle-foreground)]">
          <span className="font-semibold text-[var(--foreground)]">ACTIVE TRACK</span>
          <span>/</span>
          <span className="text-[var(--foreground)]">
            {subject.name} — {subject.subtitle}
          </span>
        </div>
        <h1 className="font-serif-editorial mt-2 text-[28px] font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-[34px]">
          {subject.name} workspace
        </h1>
        <p className="mt-1.5 max-w-2xl text-[14px] text-[var(--muted-foreground)]">
          {totalTopics} structured topics with diagrams, examples, and active-recall practice tests.
        </p>
      </div>

      {/* 2 Compact Stat Cards (Numbers Only, Tabular Figures) */}
      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>

      {/* Asymmetric Main Workbench */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Curriculum Ledger */}
        <Card className="lg:col-span-8 overflow-hidden">
          <div className="flex items-center justify-between border-b-2 border-[var(--ink-border)] bg-[var(--muted)]/50 px-5 py-3.5">
            <h2 className="font-serif-editorial text-[16px] font-semibold text-[var(--foreground)]">
              Curriculum ledger
            </h2>
            <span className="font-mono text-[12px] tabular-nums text-[var(--subtle-foreground)]">
              {curriculumSections.length} {curriculumSections.length === 1 ? 'section' : 'sections'}
            </span>
          </div>
          <div className="divide-y divide-[var(--ink-border)]/20">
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

        {/* Core References & Tools Column */}
        <div className="space-y-4 lg:col-span-4">
          <Card className="overflow-hidden border-[var(--accent)]/40">
            <button
              type="button"
              onClick={() => onSelectGuide('__approach_finder__')}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Compass size={15} strokeWidth={1.75} className="shrink-0 text-[var(--accent)]" />
                  <span className="text-[14px] font-medium text-[var(--foreground)]">
                    Approach Finder
                  </span>
                  <Badge variant="accent">Tool</Badge>
                </div>
                <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                  Pick problem DS &amp; goal to get the exact approach, complexity &amp; Java template.
                </p>
              </div>
              <ArrowRight size={16} strokeWidth={1.5} className="shrink-0 text-[var(--accent)]" />
            </button>
          </Card>

          {coreRefs.length > 0 && (
            <Card className="overflow-hidden">
              <div className="border-b border-[var(--border)] px-5 py-3.5">
                <h2 className="text-[14px] font-medium text-[var(--foreground)]">
                  Core references
                </h2>
              </div>
              <div className="divide-y divide-[var(--ink-border)]/20">
                {coreRefs.slice(0, 4).map((ref) => (
                  <button
                    key={ref.id}
                    type="button"
                    onClick={() => onSelectGuide(ref.id)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-[13px] font-medium text-[var(--foreground)]">
                          {ref.title}
                        </span>
                        <Badge variant="accent">Ref</Badge>
                      </div>
                    </div>
                    <ArrowRight size={15} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
