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
import RightSidebar from './components/RightSidebar';
import { Button } from './components/ui/button';
import { Progress } from './components/ui/progress';
import {
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Check,
  Bookmark,
  BookOpen,
  BrainCircuit,
  Home,
  ArrowLeft,
  ArrowRight,
  Terminal,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightOpen,
} from 'lucide-react';

export default function App() {
  const { sections: allSections, guides: allGuides } = guidesData;

  const [theme, setTheme] = useLocalStorage('devbook_theme', 'dark');
  const [view, setView] = useLocalStorage('devbook_view', 'landing');
  const [sidebarOpen, setSidebarOpen] = useLocalStorage('devbook_sidebar_open', true);
  const [activeSubjectId, setActiveSubjectId] = useLocalStorage('devbook_subject', 'java-all');
  const [selectedId, setSelectedId] = useLocalStorage('devbook_selected', null);
  const [completedGuides, setCompletedGuides] = useLocalStorage('devbook_completed', {});
  const [bookmarks, setBookmarks] = useLocalStorage('devbook_bookmarks', {});
  const [scratchpad, setScratchpad] = useLocalStorage('devbook_scratchpad', {});
  const [quizScores, setQuizScores] = useLocalStorage('devbook_quiz_scores', {});

  const [sidebarFilter, setSidebarFilter] = useState('all'); // 'all' | 'todo' | 'done'
  const [activeTab, setActiveTab] = useState('read'); // 'read' | 'quiz'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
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
    const guideFilter = activeSubject.guideFilter;

    const filteredSections = allSections
      .filter((sec) => !allowedSecIds || allowedSecIds.includes(sec.id))
      .map((sec) => ({
        ...sec,
        guides: sec.guides.filter((g) => (!guideFilter ? true : guideFilter(g))),
      }))
      .filter((sec) => sec.guides.length > 0);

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

  const bookmarkedGuides = useMemo(
    () => allGuides.filter((g) => Boolean(bookmarks[g.id])),
    [allGuides, bookmarks]
  );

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

  const toggleBookmark = (id) => {
    setBookmarks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const saveQuizScore = (id, scoreObj) => {
    setQuizScores((prev) => ({ ...prev, [id]: scoreObj }));
  };

  const noteKey = currentGuide ? currentGuide.id : '__general__';
  const noteText = scratchpad[noteKey] || '';
  const updateNoteText = (val) => {
    setScratchpad((prev) => ({ ...prev, [noteKey]: val }));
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

      {/* Redesigned Top Navbar (56px) */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
          {/* Left: Sidebar Toggle + Brand + Subject Switcher */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {view === 'workspace' && (
              <>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  className="lg:hidden"
                  aria-label="Toggle navigation"
                >
                  {mobileMenuOpen ? (
                    <X size={16} strokeWidth={1.5} />
                  ) : (
                    <Menu size={16} strokeWidth={1.5} />
                  )}
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setSidebarOpen((v) => !v)}
                  className="hidden lg:inline-flex"
                  aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                  title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                >
                  {sidebarOpen ? (
                    <PanelLeftClose size={16} strokeWidth={1.5} />
                  ) : (
                    <PanelLeftOpen size={16} strokeWidth={1.5} />
                  )}
                </Button>
              </>
            )}

            <button
              type="button"
              onClick={goToLanding}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--card)] text-[var(--accent)]">
                <Terminal size={15} strokeWidth={1.5} />
              </span>
              <span className="hidden text-[15px] font-medium leading-none text-[var(--foreground)] sm:inline">
                DevBook
              </span>
              <span className="hidden text-[12px] text-[var(--subtle-foreground)] md:inline">
                by Prerit
              </span>
            </button>

            <span className="hidden text-[var(--border)] sm:inline">/</span>

            <SubjectSwitcher
              activeSubjectId={activeSubject.id}
              onSelectSubject={handleSubjectChange}
            />
          </div>

          {/* Right: Inline Search + Overview + Theme Toggle */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5 sm:gap-2">
            <InlineSearch guides={guides} onSelectGuide={selectGuide} />

            <Button
              variant={view === 'workspace' && !currentGuide ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => selectGuide(null)}
              className="hidden sm:inline-flex"
            >
              <Home size={16} strokeWidth={1.5} />
              Overview
            </Button>

            <Button
              size="icon"
              variant="outline"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? (
                <Sun size={16} strokeWidth={1.5} />
              ) : (
                <Moon size={16} strokeWidth={1.5} />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1">
        {view === 'landing' ? (
          <LandingPage
            allGuidesCount={allGuides.length}
            totalQuizCount={totalQuizCount}
            completedCount={totalCompletedAll}
            onOpenWorkspace={() => selectGuide(null)}
            onSelectSubject={handleSubjectChange}
          />
        ) : (
          <div className="mx-auto flex max-w-[1440px]">
            {/* Mobile Drawer Backdrop */}
            {mobileMenuOpen && (
              <div
                className="fixed inset-0 top-14 z-30 bg-black/50 lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
            )}

            {/* Redesigned Left Sidebar */}
            <aside
              className={`${
                mobileMenuOpen
                  ? 'fixed top-14 bottom-0 left-0 z-40 block w-[280px] shadow-2xl'
                  : 'hidden'
              } ${
                sidebarOpen
                  ? 'lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:w-[272px]'
                  : 'lg:hidden'
              } shrink-0 border-r border-[var(--border)] bg-[var(--background)] p-4 overflow-y-auto`}
            >
              {/* Mobile Overview Link */}
              <div className="mb-3 sm:hidden">
                <Button
                  variant={!currentGuide ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => selectGuide(null)}
                  className="w-full justify-start"
                >
                  <Home size={16} strokeWidth={1.5} />
                  Workspace overview
                </Button>
              </div>

              {/* Track Progress & Controls */}
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--card)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[var(--foreground)]">
                      {activeSubject.name}
                    </div>
                    <div className="truncate text-[11px] text-[var(--subtle-foreground)]">
                      {activeSubject.subtitle}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--foreground)]">
                    {completedInTrack}/{guides.length}
                  </span>
                </div>
                <Progress value={trackPct} className="mt-2.5" />

                <div className="mt-3 grid grid-cols-3 gap-1 rounded-[6px] bg-[var(--muted)] p-0.5">
                  {[
                    { key: 'all', label: `All (${guides.length})` },
                    { key: 'todo', label: `Todo (${guides.length - completedInTrack})` },
                    { key: 'done', label: `Done (${completedInTrack})` },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSidebarFilter(tab.key)}
                      className={`h-6 rounded-[4px] font-mono text-[11px] tabular-nums transition-colors duration-150 cursor-pointer ${
                        sidebarFilter === tab.key
                          ? 'bg-[var(--card)] font-medium text-[var(--foreground)]'
                          : 'text-[var(--subtle-foreground)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {sections.length > 1 && (
                  <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border)] pt-2 text-[11px] text-[var(--subtle-foreground)]">
                    <span>{sections.length} sections</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAllSectionsOpen(true)}
                        className="hover:text-[var(--foreground)] cursor-pointer"
                      >
                        Expand
                      </button>
                      <span>/</span>
                      <button
                        type="button"
                        onClick={() => setAllSectionsOpen(false)}
                        className="hover:text-[var(--foreground)] cursor-pointer"
                      >
                        Collapse
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Sections */}
              <nav className="mt-2">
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
                        className="mb-2 flex w-full items-center justify-between gap-2 px-2 text-left text-[12px] font-medium text-[var(--subtle-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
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
                            const isSaved = Boolean(bookmarks[g.id]);
                            return (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => selectGuide(g.id)}
                                className={`flex h-8 w-full items-center justify-between gap-2 rounded-[8px] px-2 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                                  isActive
                                    ? 'bg-[var(--muted)] font-medium text-[var(--foreground)] shadow-[inset_2px_0_0_var(--accent)]'
                                    : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span className="w-5 shrink-0 font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                                    {String(gIdx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="truncate">{g.title}</span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1">
                                  {isSaved && (
                                    <Bookmark
                                      size={12}
                                      strokeWidth={1.5}
                                      className="fill-current text-[var(--accent)]"
                                    />
                                  )}
                                  {isDone && (
                                    <Check
                                      size={14}
                                      strokeWidth={1.75}
                                      className="text-[var(--positive)]"
                                    />
                                  )}
                                </span>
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
            <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-10">
              <div className="mx-auto max-w-4xl">
                {!currentGuide ? (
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
                      isBookmarked={Boolean(bookmarks[currentGuide.id])}
                      onToggleBookmark={() => toggleBookmark(currentGuide.id)}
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
                    <div className="mt-12 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
                      {prevGuide ? (
                        <button
                          type="button"
                          onClick={() => selectGuide(prevGuide.id)}
                          className="flex items-center gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-left transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
                        >
                          <ArrowLeft size={16} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
                          <div className="min-w-0">
                            <div className="text-[12px] text-[var(--subtle-foreground)]">
                              Previous
                            </div>
                            <div className="truncate text-[14px] font-medium text-[var(--foreground)]">
                              {prevGuide.title}
                            </div>
                          </div>
                        </button>
                      ) : (
                        <div />
                      )}

                      {nextGuide && (
                        <button
                          type="button"
                          onClick={() => selectGuide(nextGuide.id)}
                          className="flex items-center justify-end gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-right transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-[12px] text-[var(--subtle-foreground)]">
                              Next
                            </div>
                            <div className="truncate text-[14px] font-medium text-[var(--foreground)]">
                              {nextGuide.title}
                            </div>
                          </div>
                          <ArrowRight size={16} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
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
      <footer className="border-t border-[var(--border)] bg-[var(--background)]">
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

      {/* Floating Button for Right Sidebar */}
      <button
        type="button"
        onClick={() => setRightSidebarOpen(true)}
        aria-label="Open study tools sidebar"
        title="Open study tools"
        className="fixed right-5 bottom-5 z-30 inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium text-[var(--foreground)] shadow-lg transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
      >
        <PanelRightOpen size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
        <span className="hidden sm:inline">Tools</span>
        {bookmarkedGuides.length > 0 && (
          <span className="rounded-[4px] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--accent)]">
            {bookmarkedGuides.length}
          </span>
        )}
      </button>

      {/* Right Sidebar Drawer */}
      <RightSidebar
        isOpen={rightSidebarOpen}
        onClose={() => setRightSidebarOpen(false)}
        currentGuide={currentGuide}
        noteText={noteText}
        onChangeNote={updateNoteText}
        bookmarkedGuides={bookmarkedGuides}
        onSelectGuide={selectGuide}
        onOpenPractice={() => setActiveTab('quiz')}
        nextGuide={nextGuide}
      />
    </div>
  );
}
