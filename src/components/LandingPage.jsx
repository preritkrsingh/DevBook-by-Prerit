import { ArrowRight, BookOpen, BrainCircuit, Compass, Layers, Sparkles } from 'lucide-react';
import { SUBJECTS } from './SubjectSwitcher';
import { Progress } from './ui/progress';

const STUDY_STEPS = [
  {
    step: '01',
    title: 'Visualise Internals',
    detail: 'Inline memory layouts, pointer diagrams & execution traces.',
  },
  {
    step: '02',
    title: 'Spot Exam Traps',
    detail: 'GATE edge cases, undefined behaviour & complexity proofs.',
  },
  {
    step: '03',
    title: 'Active Recall',
    detail: 'Self-test quizzes & flashcards saved locally per topic.',
  },
];

const FEATURE_CARDS = [
  {
    icon: Layers,
    title: 'Inline Editorial Diagrams',
    description:
      'Every core concept pairs clean prose with custom SVG diagrams—from C struct padding and AVL rotations to JVM virtual threads.',
  },
  {
    icon: BrainCircuit,
    title: 'GATE-Grade Practice Tests',
    description:
      'Switch from Notes to Practice on any topic for code-tracing questions, flashcards, and persistent score tracking.',
  },
  {
    icon: Compass,
    title: 'DSA Approach Finder',
    description:
      'Map problem inputs and goals straight to the optimal algorithm, time/space bounds, trap warnings, and starter templates.',
  },
];

export default function LandingPage({
  allSections = [],
  allGuides = [],
  allGuidesCount,
  totalQuizCount,
  completedCount,
  completedGuides = {},
  onOpenWorkspace,
  onOpenFinder,
  onSelectSubject,
}) {
  const overallPct = allGuidesCount ? Math.round((completedCount / allGuidesCount) * 100) : 0;

  const trackCards = SUBJECTS.map((sub) => {
    const secs = allSections.filter((s) => sub.sectionIds.includes(s.id));
    const secSet = new Set(sub.sectionIds);
    const guides = allGuides.filter((g) => secSet.has(g.sectionId));
    const quizTotal = guides.reduce((sum, g) => sum + (g.quizItems?.length || 0), 0);
    const doneCount = guides.filter((g) => Boolean(completedGuides[g.id])).length;
    const pct = guides.length ? Math.round((doneCount / guides.length) * 100) : 0;

    return {
      id: sub.id,
      title: sub.name,
      description: sub.subtitle,
      meta: `${secs.length} sections · ${guides.length} topics · ${quizTotal} q`,
      doneCount,
      totalCount: guides.length,
      pct,
      route: `/${sub.id}`,
      cta: 'Open Track',
      onClick: () => onSelectSubject(sub.id),
    };
  });

  const cards = [
    ...trackCards,
    {
      id: 'approach-finder',
      title: 'Data Structure & Approach Finder',
      description: 'Pick problem input & goal to get the exact approach, complexity, and template.',
      meta: 'interactive tool · 22 patterns',
      doneCount: null,
      totalCount: null,
      pct: null,
      route: '/approach-finder',
      cta: 'Open Tool',
      onClick: onOpenFinder,
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-[1.5px] border-[var(--ink)] bg-[var(--card)] px-3.5 py-1.5 font-mono text-[11.5px] font-medium text-[var(--foreground)] shadow-[2px_3px_0px_var(--ink-shadow)]">
            <Sparkles size={13} strokeWidth={1.75} className="text-[var(--accent)]" />
            <span>devbook by prerit</span>
            <span className="text-[var(--subtle-foreground)]">·</span>
            <span className="tabular-nums text-[var(--subtle-foreground)]">
              {allGuidesCount} topics · {totalQuizCount} questions
            </span>
          </div>

          <h1 className="font-display mt-5 text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-[var(--foreground)] sm:text-[42px] lg:text-[48px]">
            Engineering notes built for{' '}
            <span className="underline decoration-[#F26B27] decoration-[3px] underline-offset-4">
              recall
            </span>
            , not skimming
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-[var(--muted-foreground)] sm:text-[16px]">
            A tactile study notebook for Java 27, C, Spring Boot, and GATE 2027 Data Structures &amp; Algorithms—combining custom inline diagrams, memory traces, and active-recall practice tests.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="inline-flex h-11 items-center gap-2 tactile-pill bg-[#F26B27] px-6 text-[14px] font-semibold text-[#111111] cursor-pointer"
            >
              Start Learning
              <ArrowRight size={16} strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onOpenFinder}
              className="inline-flex h-11 items-center gap-2 tactile-pill bg-[var(--card)] px-5 text-[14px] font-medium text-[var(--foreground)] cursor-pointer"
            >
              <Compass size={16} strokeWidth={1.75} className="text-[var(--accent)]" />
              Approach Finder
            </button>
          </div>
        </div>

        {/* Tactile Study Loop Preview Card */}
        <div className="lg:col-span-5">
          <div className="tactile-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--divider)] pb-3.5">
              <div className="flex items-center gap-2">
                <BookOpen size={15} strokeWidth={1.75} className="text-[var(--accent)]" />
                <span className="font-display text-[15px] font-bold text-[var(--foreground)]">
                  The DevBook Study Loop
                </span>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                {completedCount}/{allGuidesCount} done
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {STUDY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3 rounded-[14px] border border-[var(--divider)] bg-[var(--muted)]/55 p-3"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[12px] font-bold text-[var(--accent)] tabular-nums">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[14px] font-semibold text-[var(--foreground)]">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--muted-foreground)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-[var(--divider)] pt-3.5">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11.5px]">
                <span className="text-[var(--subtle-foreground)]">overall mastery</span>
                <span className="font-semibold tabular-nums text-[var(--foreground)]">
                  {overallPct}%
                </span>
              </div>
              <Progress value={overallPct} />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="mt-10 grid grid-cols-2 gap-3.5 sm:mt-14 sm:grid-cols-4 sm:gap-5">
        {[
          { label: 'deep-dive topics', value: allGuidesCount },
          { label: 'practice questions', value: totalQuizCount },
          { label: 'curated tracks', value: SUBJECTS.length },
          { label: 'dsa patterns', value: '22' },
        ].map((stat) => (
          <div key={stat.label} className="tactile-card px-4 py-4 sm:px-5 sm:py-5">
            <div className="font-display text-[24px] font-bold leading-none tabular-nums text-[var(--foreground)] sm:text-[28px]">
              {stat.value}
            </div>
            <div className="mt-1.5 font-mono text-[11.5px] text-[var(--subtle-foreground)]">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Tracks & Interactive Tools */}
      <section className="mt-12 sm:mt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono text-[11.5px] font-medium uppercase tracking-wider text-[var(--accent)]">
              Curriculum
            </div>
            <h2 className="font-display mt-1 text-[24px] font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-[28px]">
              Choose your study track
            </h2>
          </div>
          <p className="text-[13.5px] text-[var(--muted-foreground)]">
            Jump into any subject or use the Approach Finder to pick an algorithm.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <article
              key={card.id}
              onClick={card.onClick}
              className="tactile-card tactile-card-interactive flex flex-col justify-between p-5 sm:p-6 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3 font-mono text-[12px]">
                  <span className="font-semibold text-[#F26B27] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="truncate text-[var(--subtle-foreground)]">
                    {card.meta}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--foreground)]">
                  {card.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {card.description}
                </p>
              </div>

              <div className="mt-5">
                {card.totalCount !== null && (
                  <div className="mb-4">
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                      <span>progress</span>
                      <span>
                        {card.doneCount}/{card.totalCount} ({card.pct}%)
                      </span>
                    </div>
                    <Progress value={card.pct} />
                  </div>
                )}

                <hr className="mb-4 border-0 border-t border-[var(--divider)]" />

                <div className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate font-mono text-[12px] text-[var(--subtle-foreground)]">
                    {card.route}
                  </span>
                  <span className="inline-flex h-8 shrink-0 items-center gap-1.5 tactile-pill bg-[var(--card)] px-3.5 text-[12.5px] font-medium text-[var(--foreground)]">
                    {card.cta}
                    <ArrowRight size={13} strokeWidth={1.75} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Built-in Study Features */}
      <section className="mt-12 sm:mt-16">
        <div className="font-mono text-[11.5px] font-medium uppercase tracking-wider text-[var(--accent)]">
          Why DevBook
        </div>
        <h2 className="font-display mt-1 text-[24px] font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-[28px]">
          Everything you need in one place
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURE_CARDS.map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="tactile-card p-5 sm:p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border-[1.5px] border-[var(--ink)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <h3 className="font-display mt-4 text-[18px] font-bold text-[var(--foreground)]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
