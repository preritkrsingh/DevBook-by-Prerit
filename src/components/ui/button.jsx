import { cn } from '../../lib/utils';

const variants = {
  default:
    'bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90',
  secondary:
    'bg-[var(--muted)] text-[var(--foreground)] border border-[var(--border)] hover:bg-[var(--card)]',
  outline:
    'border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]',
  ghost:
    'bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
  accent:
    'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25 hover:bg-[var(--accent)]/20',
};

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-[8px]',
  default: 'h-9 px-3.5 text-[13px] rounded-[8px]',
  icon: 'h-8 w-8 rounded-[8px] p-0 justify-center',
};

export function Button({
  className,
  variant = 'default',
  size = 'default',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center gap-2 font-medium transition-colors duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
