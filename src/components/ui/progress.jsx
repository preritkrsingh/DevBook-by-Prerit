import { cn } from '../../lib/utils';

export function Progress({ value = 0, className }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        'h-1.5 w-full overflow-hidden rounded-[4px] bg-[var(--muted)]',
        className
      )}
    >
      <div
        className="h-full rounded-[4px] bg-[var(--accent)] transition-[width] duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
