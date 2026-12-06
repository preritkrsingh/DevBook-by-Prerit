import { cn } from '../../lib/utils';

const badgeVariants = {
  default: 'bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--border)]',
  accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25',
  positive: 'bg-[var(--positive-soft)] text-[var(--positive)] border border-[var(--positive)]/25',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[4px] px-1.5 py-0.5 font-mono text-[11px] font-normal tabular-nums',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
