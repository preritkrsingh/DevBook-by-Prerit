import { cn } from '../../lib/utils';

export function Progress({ value = 0, className }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        'h-2 w-full overflow-hidden sketch-radius-sm border-[1.5px] border-[var(--ink-border)] bg-[var(--muted)]',
        className
      )}
    >
      <div
        className="h-full bg-[var(--accent)] transition-[width] duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
