import { useState, useEffect, useRef } from 'react';
import { List, X } from 'lucide-react';

export default function TocFloatingButton({ headings }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [headings]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!headings || headings.length === 0) return null;

  return (
    <div ref={ref} className="fixed right-5 bottom-5 z-40">
      {open && (
        <div className="mb-2.5 w-72 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-[12px] border-[1.5px] border-[var(--ink-border)] bg-[var(--card)] shadow-[var(--shadow-card)]">
          <div className="flex h-10 items-center justify-between border-b border-[var(--border)] bg-[var(--muted)]/50 px-3.5">
            <span className="font-serif-editorial text-[13px] font-semibold text-[var(--foreground)]">
              Contents
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-[6px] p-1 text-[var(--subtle-foreground)] transition-colors duration-150 hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
              aria-label="Close table of contents"
            >
              <X size={14} strokeWidth={1.5} />
            </button>
          </div>
          <ul className="max-h-72 space-y-0.5 overflow-y-auto p-2 text-[12px]">
            {headings.map((h, i) => (
              <li key={`${h.id}-${i}`} className={h.level === 3 ? 'pl-3' : ''}>
                <a
                  href={`#${h.id}`}
                  onClick={() => setOpen(false)}
                  className="block truncate rounded-[6px] px-2 py-1.5 text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Table of contents"
        className="inline-flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--ink-border)] bg-[var(--card)] px-3.5 text-[13px] font-medium text-[var(--foreground)] shadow-[var(--shadow-btn)] transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
      >
        <List size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
        <span>Contents</span>
      </button>
    </div>
  );
}
