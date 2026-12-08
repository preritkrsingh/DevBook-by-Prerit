import { cn } from '../../lib/utils';

const badgeVariants = {
  default: 'bg-[var(--muted)] text-[var(--muted-foreground)] border border-[var(--ink)]',
  accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--ink)]',
  positive: 'bg-[var(--positive-soft)] text-[var(--positive)] border border-[var(--positive)]',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
