import { cn } from '../../lib/utils';

const badgeVariants = {
  default: 'bg-[var(--muted)] text-[var(--foreground)] border-[1.5px] border-[var(--ink-border)]',
  accent: 'bg-[var(--accent-soft)] text-[var(--foreground)] border-[1.5px] border-[var(--ink-border)]',
  positive: 'bg-[var(--positive-soft)] text-[var(--positive)] border-[1.5px] border-[var(--positive)]',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center sketch-radius-sm px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums',
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
