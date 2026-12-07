import { X, Bookmark, ArrowUp, BrainCircuit, ArrowRight, StickyNote } from 'lucide-react';
import { Button } from './ui/button';

export default function RightSidebar({
  isOpen,
  onClose,
  currentGuide,
  noteText,
  onChangeNote,
  bookmarkedGuides,
  onSelectGuide,
  onOpenPractice,
  nextGuide,
}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* Right Drawer Panel */}
      <aside className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-[340px] flex-col border-l border-[var(--border)] bg-[var(--background)] shadow-2xl">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border)] px-4">
          <div className="flex items-center gap-2">
            <StickyNote size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
            <span className="text-[14px] font-medium text-[var(--foreground)]">
              Study tools
            </span>
          </div>
          <Button size="icon" variant="ghost" onClick={onClose} aria-label="Close right sidebar">
            <X size={16} strokeWidth={1.5} />
          </Button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-4">
          {/* Quick Actions */}
          <div>
            <div className="mb-2 text-[12px] font-medium text-[var(--subtle-foreground)]">
              Quick actions
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="justify-start"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  onClose();
                }}
              >
                <ArrowUp size={14} strokeWidth={1.5} />
                Back to top
              </Button>
              {currentGuide && currentGuide.quizItems?.length > 0 && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="justify-start"
                  onClick={() => {
                    onOpenPractice();
                    onClose();
                  }}
                >
                  <BrainCircuit size={14} strokeWidth={1.5} />
                  Practice ({currentGuide.quizItems.length})
                </Button>
              )}
              {nextGuide && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="col-span-2 justify-between"
                  onClick={() => {
                    onSelectGuide(nextGuide.id);
                    onClose();
                  }}
                >
                  <span className="truncate">Next: {nextGuide.title}</span>
                  <ArrowRight size={14} strokeWidth={1.5} className="shrink-0" />
                </Button>
              )}
            </div>
          </div>

          {/* Personal Scratchpad for Current Topic */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[var(--subtle-foreground)]">
                {currentGuide ? 'Topic scratchpad' : 'General scratchpad'}
              </span>
              <span className="font-mono text-[11px] text-[var(--subtle-foreground)]">
                Auto-saved
              </span>
            </div>
            <textarea
              value={noteText}
              onChange={(e) => onChangeNote(e.target.value)}
              placeholder="Write key formulas, edge cases, or interview reminders..."
              rows={7}
              className="w-full resize-y rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-3 text-[13px] leading-relaxed text-[var(--foreground)] placeholder-[var(--subtle-foreground)] outline-none transition-colors duration-150 focus:border-[var(--accent)]/50 focus:ring-2 focus:ring-[var(--ring)]"
            />
          </div>

          {/* Saved / Bookmarked Topics */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[var(--subtle-foreground)]">
                Saved topics
              </span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
                {bookmarkedGuides.length}
              </span>
            </div>
            {bookmarkedGuides.length === 0 ? (
              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4 text-center text-[12px] text-[var(--subtle-foreground)]">
                Click Save on any topic to pin it here.
              </div>
            ) : (
              <div className="space-y-1">
                {bookmarkedGuides.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      onSelectGuide(g.id);
                      onClose();
                    }}
                    className="flex w-full items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-left text-[13px] text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
                  >
                    <Bookmark size={14} strokeWidth={1.5} className="shrink-0 fill-current text-[var(--accent)]" />
                    <span className="truncate">{g.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
