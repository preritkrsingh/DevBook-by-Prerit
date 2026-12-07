import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, BookMarked } from 'lucide-react';

export const SUBJECTS = [
  {
    id: 'java-all',
    name: 'Java 27',
    subtitle: 'Full curriculum',
    sectionIds: [
      '00_Master_Guides',
      '01_Learn_the_Basics',
      '02_Basics_of_OOP',
      '03_More_about_OOP',
      '04_Core_and_Modern_Java',
      '05_Collections',
      '06_Concurrency',
      '07_Utilities',
      '08_Functional_Programming',
    ],
  },
  {
    id: 'dsa-track',
    name: 'DSA in Java',
    subtitle: 'Problem solving & collections',
    sectionIds: ['00_Master_Guides', '01_Learn_the_Basics', '05_Collections'],
    guideFilter: (g) =>
      g.id !== '00_Master_Guides/Java_Language_Complete_Master_Guide',
  },
  {
    id: 'backend-track',
    name: 'Backend Engineering',
    subtitle: 'JVM, OOP, concurrency & APIs',
    sectionIds: [
      '00_Master_Guides',
      '02_Basics_of_OOP',
      '03_More_about_OOP',
      '04_Core_and_Modern_Java',
      '06_Concurrency',
      '07_Utilities',
      '08_Functional_Programming',
    ],
    guideFilter: (g) =>
      g.id !== '00_Master_Guides/Java_for_DSA_Complete_Master_Guide',
  },
  {
    id: 'oop-track',
    name: 'OOP & Design',
    subtitle: 'Classes, patterns & polymorphism',
    sectionIds: ['02_Basics_of_OOP', '03_More_about_OOP'],
  },
  {
    id: 'programming-in-c',
    name: 'Programming in C',
    subtitle: 'Pointers, recursion & memory',
    sectionIds: ['09_Programming_in_C'],
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    subtitle: 'Arrays, trees, heaps & graphs',
    sectionIds: ['10_Data_Structures'],
  },
];

export default function SubjectSwitcher({ activeSubjectId, onSelectSubject }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const active = SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0];

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-8 items-center gap-1.5 sm:gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-2 sm:px-2.5 text-[12px] sm:text-[13px] font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--muted)] cursor-pointer"
        aria-expanded={open}
        aria-label="Switch subject or skill"
      >
        <BookMarked size={15} strokeWidth={1.5} className="shrink-0 text-[var(--accent)]" />
        <span className="max-w-[88px] sm:max-w-[140px] truncate">{active.name}</span>
        <ChevronDown size={14} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
      </button>

      {open && (
        <div className="absolute left-0 top-10 z-50 w-64 overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-1.5 shadow-xl">
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--subtle-foreground)]">
            Switch subject or skill
          </div>
          <div className="space-y-0.5">
            {SUBJECTS.map((sub) => {
              const isSelected = sub.id === active.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    onSelectSubject(sub.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--muted)] text-[var(--foreground)]'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[var(--foreground)]">
                      {sub.name}
                    </div>
                    <div className="truncate text-[11px] text-[var(--subtle-foreground)]">
                      {sub.subtitle}
                    </div>
                  </div>
                  {isSelected && (
                    <Check size={15} strokeWidth={1.75} className="shrink-0 text-[var(--accent)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
