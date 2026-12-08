import { useState, useEffect, useMemo } from 'react';
import guidesData from './data/guides.json';
import { useLocalStorage } from './hooks/useLocalStorage';
import MarkdownReader from './components/MarkdownReader';
import InlineSearch from './components/InlineSearch';
import SubjectSwitcher, { SUBJECTS } from './components/SubjectSwitcher';
import QuizMode from './components/QuizMode';
import TrackerBar from './components/TrackerBar';
import DashboardHome from './components/DashboardHome';
import LandingPage from './components/LandingPage';
import TocFloatingButton from './components/TocFloatingButton';
import ApproachFinder from './components/ApproachFinder';
import { Button } from './components/ui/button';
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Check,
  BookOpen,
  BrainCircuit,
  Home,
  ArrowLeft,
  ArrowRight,
  PanelLeftClose,
  PanelLeftOpen,
  Compass,
} from 'lucide-react';

export default function App() {
  const { sections: allSections, guides: allGuides } = guidesData;

  const [theme, setTheme] = useLocalStorage('devbook_theme', 'light');
  const [view, setView] = useLocalStorage('devbook_view', 'landing');
  const [sidebarOpen, setSidebarOpen] = useLocalStorage('devbook_sidebar_open', true);
  const [activeSubjectId, setActiveSubjectId] = useLocalStorage('devbook_subject', 'java-all');
  const [selectedId, setSelectedId] = useLocalStorage('devbook_selected', null);
  const [completedGuides, setCompletedGuides] = useLocalStorage('devbook_completed', {});
  const [quizScores, setQuizScores] = useLocalStorage('devbook_quiz_scores', {});

  const [sidebarFilter, setSidebarFilter] = useState('all'); // 'all' | 'todo' | 'done'
  const [activeTab, setActiveTab] = useState('read'); // 'read' | 'quiz'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [openSections, setOpenSections] = useState(() => {
    const initial = {};
    for (const s of allSections) initial[s.id] = true;
    return initial;
  });

  useEffect(() => {
    setOpenSections((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const s of allSections) {
        if (next[s.id] === undefined) {
          next[s.id] = true;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [allSections]);

  // Reading scroll progress indicator
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [selectedId, view]);

  // Strict two-theme toggle (Dark / Light)
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const activeSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0],
    [activeSubjectId]
  );

  const { sections, guides } = useMemo(() => {
    const allowedSecIds = activeSubject.sectionIds;
    const filteredSections = allSections.filter(
      (sec) => !allowedSecIds || allowedSecIds.includes(sec.id)
    );
    const allowedGuideIds = new Set(
      filteredSections.flatMap((sec) => sec.guides.map((g) => g.id))
    );
    const filteredGuides = allGuides.filter((g) => allowedGuideIds.has(g.id));
    return { sections: filteredSections, guides: filteredGuides };
  }, [allSections, allGuides, activeSubject]);

  const currentIndex = useMemo(
    () => guides.findIndex((g) => g.id === selectedId),
    [guides, selectedId]
  );
  const currentGuide = currentIndex >= 0 ? guides[currentIndex] : null;
  const prevGuide = currentIndex > 0 ? guides[currentIndex - 1] : null;
  const nextGuide =
    currentIndex >= 0 && currentIndex < guides.length - 1
      ? guides[currentIndex + 1]
      : null;

  const selectGuide = (id) => {
    setView('workspace');
    setSelectedId(id);
    setActiveTab('read');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToLanding = () => {
    setView('landing');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubjectChange = (subjectId) => {
    setActiveSubjectId(subjectId);
    setSelectedId(null);
    setView('workspace');
    setActiveTab('read');
  };

  const handleNavigateLink = (href) => {
    const clean = href.replace(/^\.\//, '').replace(/\.md$/, '');
    const match = allGuides.find(
      (g) => g.id === clean || g.id.endsWith('/' + clean) || g.fileName === href
    );
    if (match) selectGuide(match.id);
  };

  const toggleSection = (secId) => {
    setOpenSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const setAllSectionsOpen = (open) => {
    const next = {};
    for (const s of sections) next[s.id] = open;
    setOpenSections((prev) => ({ ...prev, ...next }));
  };

  const toggleComplete = (id) => {
    setCompletedGuides((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const saveQuizScore = (id, scoreObj) => {
    setQuizScores((prev) => ({ ...prev, [id]: scoreObj }));
  };

  const completedInTrack = guides.filter((g) => completedGuides[g.id]).length;
  const trackPct = guides.length ? Math.round((completedInTrack / guides.length) * 100) : 0;
  const totalCompletedAll = Object.values(completedGuides).filter(Boolean).length;
  const totalQuizCount = useMemo(
    () => allGuides.reduce((sum, g) => sum + (g.quizItems ? g.quizItems.length : 0), 0),
    [allGuides]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Top Reading Progress Bar */}
      {view === 'workspace' && currentGuide && activeTab === 'read' && (
        <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Full-Width Neo-Brutalist Top Navbar */}
      <header className="sticky top-0 z-40 border-b-[1.5px] border-[var(--ink)] bg-[var(--card)]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          {/* Left: Sidebar Toggle + Bold Brand Wordmark + Subject Switcher */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {view === 'workspace' && (
              <>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  className="inline-flex h-9 w-9 items-center justify-center tactile-pill bg-[var(--card)] text-[var(--foreground)] lg:hidden cursor-pointer"
                  aria-label="Toggle navigation"
                >
                  {mobileMenuOpen ? (
                    <X size={16} strokeWidth={1.75} />
                  ) : (
                    <Menu size={16} strokeWidth={1.75} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarOpen((v) => !v)}
                  className="hidden h-9 w-9 items-center justify-center tactile-pill bg-[var(--card)] text-[var(--foreground)] lg:inline-flex cursor-pointer"
                  aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                  title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                >
                  {sidebarOpen ? (
                    <PanelLeftClose size={16} strokeWidth={1.75} />
                  ) : (
                    <PanelLeftOpen size={16} strokeWidth={1.75} />
                  )}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={goToLanding}
              className="flex shrink-0 items-baseline gap-1.5 text-left cursor-pointer"
            >
              <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-[19px]">
                DevBook
              </span>
              <span className="hidden font-mono text-[12px] text-[var(--subtle-foreground)] xl:inline">
                by Prerit
              </span>
            </button>

            <span className="hidden text-[var(--divider)] sm:inline">/</span>

            <SubjectSwitcher
              activeSubjectId={activeSubject.id}
              onSelectSubject={handleSubjectChange}
            />
          </div>

          {/* Centre: Clean Spaced Navigation Links (Plain Text, No Background) */}
          <nav className="hidden items-center gap-4 md:flex lg:gap-6">
            <button
              type="button"
              onClick={() => selectGuide(null)}
              className={`text-[14px] transition-colors duration-150 cursor-pointer ${
                view === 'workspace' && !currentGuide && selectedId !== '__approach_finder__'
                  ? 'font-semibold text-[var(--foreground)] underline decoration-[#F26B27] decoration-2 underline-offset-4'
                  : 'font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => selectGuide('__approach_finder__')}
              className={`text-[14px] transition-colors duration-150 cursor-pointer ${
                view === 'workspace' && selectedId === '__approach_finder__'
                  ? 'font-semibold text-[var(--foreground)] underline decoration-[#F26B27] decoration-2 underline-offset-4'
                  : 'font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              Approach Finder
            </button>
            <button
              type="button"
              onClick={() => handleSubjectChange('java-new')}
              className={`text-[14px] transition-colors duration-150 cursor-pointer ${
                view === 'workspace' && activeSubject.id === 'java-new'
                  ? 'font-semibold text-[var(--foreground)] underline decoration-[#F26B27] decoration-2 underline-offset-4'
                  : 'font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
              }`}
            >
              Java New
            </button>
          </nav>

          {/* Right: Inline Search + Circular Theme Toggle + Solid Orange Pill CTA */}
          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-2.5">
            <InlineSearch guides={guides} onSelectGuide={selectGuide} />

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center tactile-pill bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? (
                <Sun size={16} strokeWidth={1.75} />
              ) : (
                <Moon size={16} strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={() => selectGuide(null)}
              className={`hidden h-9 shrink-0 items-center gap-1.5 tactile-pill bg-[#F26B27] px-4 text-[13px] font-semibold text-[#111111] cursor-pointer ${
                view === 'landing' ? 'sm:inline-flex' : 'lg:inline-flex'
              }`}
            >
              Start Learning
              <ArrowRight size={14} strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1">
        {view === 'landing' ? (
          <LandingPage
            allSections={allSections}
            allGuides={allGuides}
            allGuidesCount={allGuides.length}
            totalQuizCount={totalQuizCount}
            completedCount={totalCompletedAll}
            onOpenWorkspace={() => selectGuide(null)}
            onOpenFinder={() => selectGuide('__approach_finder__')}
            onSelectSubject={handleSubjectChange}
          />
        ) : (
          <div className="mx-auto flex max-w-[1440px]">
            {/* Mobile Drawer Backdrop */}
            {mobileMenuOpen && (
              <div
                className="fixed inset-0 top-16 z-30 bg-black/50 lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
            )}

            {/* New Unslopped Left Sidebar (No bulky box, clean flat editorial hierarchy) */}
            <aside
              className={`${
                mobileMenuOpen
                  ? 'fixed top-16 bottom-0 left-0 z-40 block w-[280px] max-w-[85vw] shadow-2xl'
                  : 'hidden'
              } ${
                sidebarOpen
                  ? 'lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-[264px]'
                  : 'lg:hidden'
              } shrink-0 border-r-[1.5px] border-[var(--ink)] bg-[var(--card)] px-3.5 py-4 overflow-y-auto`}
            >
              {/* Mobile & Small-Tablet Overview & Approach Finder Links */}
              <div className="mb-3 space-y-1 md:hidden">
                <button
                  type="button"
                  onClick={() => selectGuide(null)}
                  className="flex h-8 w-full items-center gap-2 rounded-[8px] px-2 text-[13px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  <Home size={15} strokeWidth={1.5} />
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectGuide('__approach_finder__')}
                  className="flex h-8 w-full items-center gap-2 rounded-[8px] px-2 text-[13px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  <Compass size={15} strokeWidth={1.5} className="text-[var(--accent)]" />
                  <span>Approach Finder</span>
                </button>
              </div>

              {/* Minimal Track Summary (No card box) */}
              <div className="px-2 pb-3 border-b border-[var(--border)]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] font-medium text-[var(--foreground)]">
                    {activeSubject.name}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                    {completedInTrack}/{guides.length}
                  </span>
                </div>
                <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--muted)]">
                  <div
                    className="h-full bg-[var(--accent)] transition-[width] duration-300"
                    style={{ width: `${trackPct}%` }}
                  />
                </div>

                {/* Quiet Inline Filters & Expand/Collapse */}
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-2.5">
                    {[
                      { key: 'all', label: 'All' },
                      { key: 'todo', label: 'Todo' },
                      { key: 'done', label: 'Done' },
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setSidebarFilter(tab.key)}
                        className={`transition-colors duration-150 cursor-pointer ${
                          sidebarFilter === tab.key
                            ? 'font-medium text-[var(--foreground)]'
                            : 'text-[var(--subtle-foreground)] hover:text-[var(--foreground)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  {sections.length > 1 && (
                    <div className="flex items-center gap-1.5 text-[var(--subtle-foreground)]">
                      <button
                        type="button"
                        onClick={() => setAllSectionsOpen(true)}
                        className="hover:text-[var(--foreground)] cursor-pointer"
                      >
                        Expand
                      </button>
                      <span>·</span>
                      <button
                        type="button"
                        onClick={() => setAllSectionsOpen(false)}
                        className="hover:text-[var(--foreground)] cursor-pointer"
                      >
                        Collapse
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation Sections */}
              <nav className="mt-1">
                {sections.map((sec, secIdx) => {
                  const visibleGuides =
                    sidebarFilter === 'todo'
                      ? sec.guides.filter((g) => !completedGuides[g.id])
                      : sidebarFilter === 'done'
                        ? sec.guides.filter((g) => Boolean(completedGuides[g.id]))
                        : sec.guides;
                  if (visibleGuides.length === 0) return null;

                  const secDone = sec.guides.filter((g) => completedGuides[g.id]).length;
                  const isOpen = openSections[sec.id];
                  return (
                    <div key={sec.id} className={secIdx === 0 ? 'mt-4' : 'mt-6'}>
                      <button
                        type="button"
                        onClick={() => toggleSection(sec.id)}
                        className="mb-1.5 flex w-full items-center justify-between gap-2 px-2 text-left text-[12px] font-medium text-[var(--subtle-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                      >
                        <span className="truncate">{sec.title}</span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <span className="font-mono text-[11px] tabular-nums">
                            {secDone}/{sec.guides.length}
                          </span>
                          {isOpen ? (
                            <ChevronDown size={14} strokeWidth={1.5} />
                          ) : (
                            <ChevronRight size={14} strokeWidth={1.5} />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="space-y-0.5">
                          {visibleGuides.map((g, gIdx) => {
                            const isActive = g.id === selectedId;
                            const isDone = Boolean(completedGuides[g.id]);
                            return (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => selectGuide(g.id)}
                                className={`flex h-8 w-full items-center justify-between gap-2 rounded-[8px] px-2 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                                  isActive
                                    ? 'bg-[var(--muted)] font-medium text-[var(--foreground)]'
                                    : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50 hover:text-[var(--foreground)]'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span
                                    className={`w-5 shrink-0 font-mono text-[11px] tabular-nums ${
                                      isActive
                                        ? 'text-[var(--accent)]'
                                        : 'text-[var(--subtle-foreground)]'
                                    }`}
                                  >
                                    {String(gIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="truncate">{g.title}</span>
                                </span>
                                {isDone && (
                                  <Check
                                    size={14}
                                    strokeWidth={1.75}
                                    className="shrink-0 text-[var(--positive)]"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Center Reading / Workspace Area */}
            <main className="min-w-0 flex-1 px-3.5 py-5 sm:px-6 sm:py-6 lg:px-10">
              <div
                className={`mx-auto transition-[max-width] duration-200 ${
                  sidebarOpen ? 'max-w-4xl' : 'max-w-6xl prose-expanded'
                }`}
              >
                {selectedId === '__approach_finder__' ? (
                  <ApproachFinder onSelectGuide={selectGuide} />
                ) : !currentGuide ? (
                  <DashboardHome
                    subject={activeSubject}
                    sections={sections}
                    guides={guides}
                    completedGuides={completedGuides}
                    quizScores={quizScores}
                    onSelectGuide={selectGuide}
                  />
                ) : (
                  <>
                    <TrackerBar
                      guide={currentGuide}
                      isCompleted={Boolean(completedGuides[currentGuide.id])}
                      onToggleComplete={() => toggleComplete(currentGuide.id)}
                    />

                    {/* Notes vs Practice Tabs */}
                    {currentGuide.quizItems && currentGuide.quizItems.length > 0 && (
                      <div className="mb-6 flex items-center gap-2 border-b border-[var(--border)] pb-3">
                        <Button
                          size="sm"
                          variant={activeTab === 'read' ? 'default' : 'ghost'}
                          onClick={() => setActiveTab('read')}
                        >
                          <BookOpen size={16} strokeWidth={1.5} />
                          Notes
                        </Button>
                        <Button
                          size="sm"
                          variant={activeTab === 'quiz' ? 'default' : 'ghost'}
                          onClick={() => setActiveTab('quiz')}
                        >
                          <BrainCircuit size={16} strokeWidth={1.5} />
                          Practice ({currentGuide.quizItems.length})
                        </Button>
                      </div>
                    )}

                    {activeTab === 'read' ? (
                      <MarkdownReader
                        content={currentGuide.content}
                        onNavigateLink={handleNavigateLink}
                      />
                    ) : (
                      <QuizMode
                        guide={currentGuide}
                        savedScore={quizScores[currentGuide.id]}
                        onSaveScore={saveQuizScore}
                      />
                    )}

                    {/* Prev / Next Footer */}
                    <div className="mt-12 grid gap-4 border-t border-[var(--divider)] pt-6 sm:grid-cols-2">
                      {prevGuide ? (
                        <button
                          type="button"
                          onClick={() => selectGuide(prevGuide.id)}
                          className="tactile-card tactile-card-interactive flex items-center gap-3 p-4 text-left cursor-pointer"
                        >
                          <ArrowLeft size={16} strokeWidth={1.75} className="shrink-0 text-[var(--foreground)]" />
                          <div className="min-w-0">
                            <div className="font-mono text-[12px] text-[var(--subtle-foreground)]">
                              Previous
                            </div>
                            <div className="font-display truncate text-[15px] font-semibold text-[var(--foreground)]">
                              {prevGuide.title}
                            </div>
                          </div>
                        </button>
                      ) : (
                        <div className="hidden sm:block" />
                      )}

                      {nextGuide && (
                        <button
                          type="button"
                          onClick={() => selectGuide(nextGuide.id)}
                          className="tactile-card tactile-card-interactive flex items-center justify-end gap-3 p-4 text-right cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="font-mono text-[12px] text-[var(--subtle-foreground)]">
                              Next
                            </div>
                            <div className="font-display truncate text-[15px] font-semibold text-[var(--foreground)]">
                              {nextGuide.title}
                            </div>
                          </div>
                          <ArrowRight size={16} strokeWidth={1.75} className="shrink-0 text-[var(--foreground)]" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </main>
          </div>
        )}
      </div>

      {/* Small Minimal Footer */}
      <footer className="border-t-[1.5px] border-[var(--ink)] bg-[var(--card)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-[12px] text-[var(--subtle-foreground)] sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-medium text-[var(--foreground)]">DevBook by Prerit</span>
            <span>·</span>
            <span>Built for focused engineering study</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums">
            <span>{allGuides.length} topics</span>
            <a
              href="https://github.com/preritkrsingh/DevBook-by-Prerit"
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-150 hover:text-[var(--foreground)]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Button for Table of Contents ONLY */}
      {view === 'workspace' && currentGuide && activeTab === 'read' && (
        <TocFloatingButton headings={currentGuide.headings} />
      )}
    </div>
  );
}
