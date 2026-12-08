import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, FileText, ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';

export default function InlineSearch({ guides, onSelectGuide }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return guides.slice(0, 8);

    const scored = [];
    for (const g of guides) {
      const titleIdx = g.title.toLowerCase().indexOf(q);
      const secIdx = g.sectionTitle.toLowerCase().indexOf(q);
      const bodyIdx = g.plainText.toLowerCase().indexOf(q);

      if (titleIdx !== -1 || secIdx !== -1 || bodyIdx !== -1) {
        let score = 0;
        if (titleIdx !== -1) score += 100 - titleIdx;
        if (secIdx !== -1) score += 30;
        if (bodyIdx !== -1) score += 10;

        let snippet = '';
        if (bodyIdx !== -1) {
          const start = Math.max(0, bodyIdx - 40);
          const end = Math.min(g.plainText.length, bodyIdx + q.length + 75);
          snippet =
            (start > 0 ? '...' : '') +
            g.plainText.slice(start, end) +
            (end < g.plainText.length ? '...' : '');
        }
        scored.push({ guide: g, score, snippet });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 10).map((s) => ({ ...s.guide, snippet: s.snippet }));
  }, [query, guides]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      onSelectGuide(results[activeIndex].id);
      setOpen(false);
      setQuery('');
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className="relative min-w-0 flex-1 sm:max-w-xs">
      <div className="flex h-8 items-center gap-2 sketch-radius-sm border-2 border-[var(--ink-border)] bg-[var(--background)] px-2.5 shadow-[2px_2px_0px_0px_var(--ink-shadow)] transition-colors duration-150 focus-within:bg-[var(--card)] focus-within:ring-2 focus-within:ring-[var(--ring)]">
        <Search size={16} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search"
          aria-label="Search guides"
          className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder-[var(--subtle-foreground)] outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[var(--subtle-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
            aria-label="Clear search"
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Anchored Dropdown Results (Full width on mobile, anchored below input on sm+) */}
      {open && (
        <div className="fixed left-3 right-3 top-15 z-50 overflow-hidden sketch-radius border-2 border-[var(--ink-border)] bg-[var(--card)] shadow-[5px_5px_0px_0px_var(--ink-shadow)] sm:absolute sm:left-0 sm:right-0 sm:top-11">
          <div className="max-h-80 overflow-y-auto p-1.5">
            {results.length === 0 ? (
              <div className="py-8 text-center text-[13px] text-[var(--subtle-foreground)]">
                No guides match &ldquo;{query}&rdquo;
              </div>
            ) : (
              results.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectGuide(item.id);
                    setOpen(false);
                    setQuery('');
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full items-start gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors duration-150 cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[var(--muted)] text-[var(--foreground)]'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/60'
                  }`}
                >
                  <FileText
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-[var(--subtle-foreground)]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-medium text-[var(--foreground)]">
                        {item.title}
                      </span>
                      <Badge className="shrink-0">{item.sectionTitle}</Badge>
                    </div>
                    {item.snippet && (
                      <p className="mt-0.5 line-clamp-1 text-[12px] text-[var(--subtle-foreground)]">
                        {item.snippet}
                      </p>
                    )}
                  </div>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-[var(--subtle-foreground)]"
                  />
                </button>
              ))
            )}
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 font-mono text-[11px] tabular-nums text-[var(--subtle-foreground)]">
            <span>Enter to open, Esc to close</span>
            <span>{results.length} shown</span>
          </div>
        </div>
      )}
    </div>
  );
}
