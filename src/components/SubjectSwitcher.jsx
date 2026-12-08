import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export const SUBJECTS = [
  {
    id: 'java-all',
    name: 'Java 27',
    subtitle: 'Language, OOP, collections & concurrency',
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
    id: 'java-new',
    name: 'Java New',
    subtitle: 'Full Mastery Rebuild (Java 27 + Ecosystem)',
    sectionIds: [
      '22_Java_New',
      '22_Java_New_01_Learn_the_Basics',
      '22_Java_New_02_Basics_of_OOP',
      '22_Java_New_03_More_about_OOP',
      '22_Java_New_04_Core_and_Modern_Java',
      '22_Java_New_05_Collections',
      '22_Java_New_06_Concurrency',
      '22_Java_New_07_Utilities_and_Networking',
      '22_Java_New_08_Functional_Programming',
      '22_Java_New_09_Java_Ecosystem',
    ],
  },
  {
    id: 'c-gate',
    name: 'Programming in C (GATE)',
    subtitle: 'Pointers, recursion, memory layout & code tracing',
    sectionIds: ['23_C_GATE'],
  },
  {
    id: 'dsa-gate',
    name: 'DSA (GATE 2027)',
    subtitle: 'GATE CSE Section 4 (DS) & Section 5 (Algorithms)',
    sectionIds: ['24_DSA_GATE_DS', '24_DSA_GATE_Algo'],
  },
  {
    id: 'data-structures',
    name: 'Data Structures & Algorithms',
    subtitle: 'Complexity, trees, graphs & problem patterns',
    sectionIds: [
      '10_Data_Structures',
      '18_Complexity_Search_and_Sort',
      '19_Advanced_Graphs_and_Trees',
      '20_Problem_Solving_Techniques',
      '21_DSA_Pattern_Recognition',
    ],
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    subtitle: 'IoC, MVC, Data JPA, Security & Cloud',
    sectionIds: [
      '11_Spring_Foundations',
      '12_Spring_Boot_Core',
      '13_Spring_MVC_and_REST',
      '14_Spring_Data_and_Hibernate',
      '15_Spring_Security',
      '16_Spring_Cloud_and_Microservices',
      '17_Spring_Testing_and_Production',
    ],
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
        className="inline-flex h-9 items-center gap-1.5 tactile-pill bg-[var(--card)] px-3.5 text-[13px] font-medium text-[var(--foreground)] cursor-pointer"
        aria-expanded={open}
        aria-label="Switch subject"
      >
        <span className="max-w-[110px] sm:max-w-[160px] truncate">{active.name}</span>
        <ChevronDown size={14} strokeWidth={1.5} className="shrink-0 text-[var(--subtle-foreground)]" />
      </button>

      {open && (
        <div className="absolute left-0 top-11 z-50 w-64 overflow-hidden rounded-[18px] border-[1.5px] border-[var(--ink)] bg-[var(--card)] p-2 shadow-[3px_4px_0px_var(--ink-shadow)]">
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-[var(--subtle-foreground)]">
            Subjects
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
