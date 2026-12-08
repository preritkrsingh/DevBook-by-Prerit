import { ArrowRight } from 'lucide-react';
import { Card } from './ui/card';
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

  return (
    <div className="mx-auto max-w-[1120px] space-y-8 py-1 sm:space-y-10 sm:py-2">
      {/* Page / Section Header */}
      <header className="max-w-2xl">
        <div className="font-mono text-[12px] font-medium text-[var(--subtle-foreground)]">
          /{subject.id} · {sections.length} sections · {totalTopics} topics
        </div>
        <h1 className="font-display mt-2.5 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--foreground)] sm:text-[36px] sm:leading-[1.12]">
          {subject.name}
        </h1>
        <p className="mt-2 text-[15px] text-[var(--muted-foreground)]">
          {subject.subtitle}
        </p>
      </header>

      {/* 2 Compact Tactile Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <Card className="p-4 sm:p-6">
          <div className="font-mono text-[12px] text-[var(--subtle-foreground)]">
            topics completed
          </div>
          <div className="font-display mt-2 flex items-baseline gap-2.5 text-[30px] font-bold leading-none tabular-nums text-[var(--foreground)]">
            <span>{completedCount}</span>
            <span className="font-mono text-[13px] font-normal text-[var(--subtle-foreground)]">
              / {totalTopics} ({pct}%)
            </span>
          </div>
          <Progress value={pct} className="mt-4" />
        </Card>

        <Card className="p-4 sm:p-6">
          <div className="font-mono text-[12px] text-[var(--subtle-foreground)]">
            average test score
          </div>
          <div className="font-display mt-2 flex items-baseline gap-2.5 text-[30px] font-bold leading-none tabular-nums text-[var(--foreground)]">
            <span>{avgQuiz !== null ? `${avgQuiz}%` : '—'}</span>
            <span className="font-mono text-[13px] font-normal text-[var(--subtle-foreground)]">
              {quizzesTaken} taken
            </span>
          </div>
        </Card>
      </div>

      {/* 2-Column Responsive Section Card Grid */}
      <section className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
        {sections.map((sec, idx) => {
          const secDone = sec.guides.filter((g) => completedGuides[g.id]).length;
          const secQuiz = sec.guides.reduce((sum, g) => sum + (g.quizCount || 0), 0);
          const slug = '/' + sec.id.replace(/^\d+_/, '').toLowerCase().replace(/_/g, '-');
          const firstTitle = sec.guides[0]?.title || 'Explore topics in this section';

          return (
            <article
              key={sec.id}
              onClick={() => sec.guides[0] && onSelectGuide(sec.guides[0].id)}
              className="tactile-card tactile-card-interactive flex flex-col justify-between p-5 sm:p-7 cursor-pointer"
            >
              <div>
                {/* 1. Top Row */}
                <div className="flex items-center justify-between gap-3 font-mono text-[12px]">
                  <span className="font-semibold text-[#F26B27] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="truncate text-[var(--subtle-foreground)]">
                    {sec.guides.length} topics · {secDone}/{sec.guides.length} done · {secQuiz} q
                  </span>
                </div>

                {/* 2. Middle */}
                <h2 className="font-display mt-3 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--foreground)] sm:text-[22px]">
                  {sec.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-[14px] text-[var(--muted-foreground)]">
                  Starts with: {firstTitle}
                </p>
              </div>

              <div>
                {/* 3. Divider */}
                <hr className="my-5 border-0 border-t border-[var(--divider)]" />

                {/* 4. Bottom Row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate font-mono text-[12px] text-[var(--subtle-foreground)]">
                    {slug}
                  </span>
                  <span className="inline-flex h-8 shrink-0 items-center gap-1.5 tactile-pill bg-[var(--card)] px-3.5 text-[12.5px] font-medium text-[var(--foreground)]">
                    Open Section
                    <ArrowRight size={13} strokeWidth={1.75} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}

        {/* Approach Finder Tool Card */}
        <article
          onClick={() => onSelectGuide('__approach_finder__')}
          className="tactile-card tactile-card-interactive flex flex-col justify-between p-5 sm:p-7 cursor-pointer"
        >
          <div>
            <div className="flex items-center justify-between gap-3 font-mono text-[12px]">
              <span className="font-semibold text-[#F26B27] tabular-nums">
                {String(sections.length + 1).padStart(2, '0')}.
              </span>
              <span className="text-[var(--subtle-foreground)]">
                interactive tool · 22 patterns
              </span>
            </div>
            <h2 className="font-display mt-3 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--foreground)] sm:text-[22px]">
              Data Structure &amp; Approach Finder
            </h2>
            <p className="mt-1.5 line-clamp-2 text-[14px] text-[var(--muted-foreground)]">
              Pick problem input &amp; goal to get the exact approach, complexity &amp; Java template.
            </p>
          </div>

          <div>
            <hr className="my-5 border-0 border-t border-[var(--divider)]" />
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[12px] text-[var(--subtle-foreground)]">
                /approach-finder
              </span>
              <span className="inline-flex h-8 shrink-0 items-center gap-1.5 tactile-pill bg-[var(--card)] px-3.5 text-[12.5px] font-medium text-[var(--foreground)]">
                Open Tool
                <ArrowRight size={13} strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
