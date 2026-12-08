import { ArrowRight } from 'lucide-react';
import { SUBJECTS } from './SubjectSwitcher';

export default function LandingPage({
  allSections = [],
  allGuides = [],
  allGuidesCount,
  totalQuizCount,
  completedCount,
  onOpenWorkspace,
  onOpenFinder,
  onSelectSubject,
}) {
  const trackCards = SUBJECTS.map((sub) => {
    const secs = allSections.filter((s) => sub.sectionIds.includes(s.id));
    const secSet = new Set(sub.sectionIds);
    const guides = allGuides.filter((g) => secSet.has(g.sectionId));
    const quizTotal = guides.reduce((sum, g) => sum + (g.quizItems?.length || 0), 0);
    return {
      id: sub.id,
      title: sub.name,
      description: sub.subtitle,
      meta: `${secs.length} sections · ${guides.length} topics · ${quizTotal} questions`,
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
      route: '/approach-finder',
      cta: 'Open Tool',
      onClick: onOpenFinder,
    },
  ];

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-16">
      {/* Page / Section Header */}
      <header className="max-w-2xl">
        <div className="font-mono text-[12px] font-medium text-[var(--subtle-foreground)]">
          devbook by prerit · {allGuidesCount} topics · {totalQuizCount} questions · {completedCount} completed
        </div>

        <h1 className="font-display mt-3 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--foreground)] sm:text-[36px] sm:leading-[1.12]">
          Engineering notes built for recall, not skimming
        </h1>

        <p className="mt-3 text-[15px] leading-[1.6] text-[var(--muted-foreground)]">
          A tactile study notebook for Java 27, C, Spring Boot, and Data Structures &amp; Algorithms with inline diagrams and active-recall practice tests.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenWorkspace}
            className="inline-flex h-10 items-center gap-2 tactile-pill bg-[#F26B27] px-5 text-[13.5px] font-semibold text-[#111111] cursor-pointer"
          >
            Start Learning
            <ArrowRight size={15} strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onOpenFinder}
            className="inline-flex h-10 items-center gap-2 tactile-pill bg-[var(--card)] px-5 text-[13.5px] font-medium text-[var(--foreground)] cursor-pointer"
          >
            Approach Finder
          </button>
        </div>
      </header>

      {/* 2-Column Responsive Card Grid */}
      <section className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
        {cards.map((card, idx) => (
          <article
            key={card.id}
            onClick={card.onClick}
            className="tactile-card tactile-card-interactive flex flex-col justify-between p-5 sm:p-7 cursor-pointer"
          >
            <div>
              {/* 1. Top Row */}
              <div className="flex items-center justify-between gap-3 font-mono text-[12px]">
                <span className="font-semibold text-[#F26B27] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span className="truncate text-[var(--subtle-foreground)]">
                  {card.meta}
                </span>
              </div>

              {/* 2. Middle */}
              <h2 className="font-display mt-3 text-[20px] font-bold leading-snug tracking-[-0.02em] text-[var(--foreground)] sm:text-[22px]">
                {card.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-[14px] text-[var(--muted-foreground)]">
                {card.description}
              </p>
            </div>

            <div>
              {/* 3. Divider */}
              <hr className="my-5 border-0 border-t border-[var(--divider)]" />

              {/* 4. Bottom Row */}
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
      </section>
    </div>
  );
}
