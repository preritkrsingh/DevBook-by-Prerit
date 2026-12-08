export function SketchMascotIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 14 L6 5 L14 10 Q18 8.5 22 10 L30 5 L28 14 Q31 20 28 27 Q23 32 18 32 Q13 32 8 27 Q5 20 8 14 Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="var(--card)"
      />
      <circle cx="13.5" cy="18.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="22.5" cy="18.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16.1 18.5 L19.9 18.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="13.5" cy="18.5" r="0.9" fill="currentColor" />
      <circle cx="22.5" cy="18.5" r="0.9" fill="currentColor" />
      <path d="M16.5 23.5 Q18 25 19.5 23.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 21 L9.5 20.5 M5 24 L9.5 23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M31 21 L26.5 20.5 M31 24 L26.5 23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function SketchBookIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7.5 Q10 5.5 16 8.5 Q22 5.5 28 7.5 L28 24.5 Q22 22.5 16 25.5 Q10 22.5 4 24.5 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="var(--card)"
      />
      <path d="M16 8.5 L16 25.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 12.5 L12.5 12 M8 16 L13 15.5 M8 19.5 L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.5 12 L24 12.5 M19 15.5 L24 16 M20 19 L24 19.5" stroke="var(--accent)" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function SketchCompassIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4 C23 4 28 9.2 28 16 C28 22.8 22.8 28 16 28 C9.2 28 4 22.8 4 16 C4 9.2 9 4 16 4 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--card)"
      />
      <path
        d="M20.5 11.5 L17.8 18.2 L11.2 20.8 L14 14.2 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="var(--accent)"
      />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SketchTreeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 9 L9.5 17.5 M16 9 L22.5 17.5 M9.5 17.5 L6 24 M9.5 17.5 L13 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="7" r="3" stroke="currentColor" strokeWidth="2" fill="var(--accent)" />
      <circle cx="9.5" cy="17.5" r="2.8" stroke="currentColor" strokeWidth="1.8" fill="var(--card)" />
      <circle cx="22.5" cy="17.5" r="2.8" stroke="currentColor" strokeWidth="1.8" fill="var(--card)" />
      <circle cx="6" cy="24.5" r="2.3" stroke="currentColor" strokeWidth="1.7" fill="var(--card)" />
      <circle cx="13" cy="24.5" r="2.3" stroke="currentColor" strokeWidth="1.7" fill="var(--card)" />
    </svg>
  );
}
