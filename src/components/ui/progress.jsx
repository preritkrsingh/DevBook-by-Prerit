import { cn } from '../../lib/utils';

export function Progress({ value = 0, className }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        'h-2 w-full overflow-hidden rounded-full border border-[var(--ink)] bg-[var(--muted)]',
        className
      )}
    >
      <div
        className="h-full rounded-full bg-[#F26B27] transition-[width] duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
