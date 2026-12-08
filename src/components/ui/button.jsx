import { cn } from '../../lib/utils';

const variants = {
  default:
    'border-2 border-[var(--ink-border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[3px_3px_0px_0px_var(--ink-shadow)] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_var(--ink-shadow)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  secondary:
    'border-2 border-[var(--ink-border)] bg-[var(--card)] text-[var(--foreground)] shadow-[3px_3px_0px_0px_var(--ink-shadow)] hover:bg-[var(--muted)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  outline:
    'border-2 border-[var(--ink-border)] bg-[var(--card)] text-[var(--foreground)] shadow-[2px_2px_0px_0px_var(--ink-shadow)] hover:bg-[var(--muted)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
  ghost:
    'border-2 border-transparent bg-transparent text-[var(--muted-foreground)] hover:border-[var(--ink-border)]/30 hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
  accent:
    'border-2 border-[var(--ink-border)] bg-[var(--accent)] text-[#111110] font-semibold shadow-[3px_3px_0px_0px_var(--ink-shadow)] hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
};

const sizes = {
  sm: 'h-8 px-3 text-xs sketch-radius-sm',
  default: 'h-9 px-3.5 text-[13px] sketch-radius-sm',
  icon: 'h-8 w-8 sketch-radius-sm p-0 justify-center',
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
        'inline-flex items-center gap-2 font-medium transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
