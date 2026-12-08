import { cn } from '../../lib/utils';

const variants = {
  default:
    'border-[1.5px] border-[var(--ink-border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-btn)] hover:opacity-90 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none',
  secondary:
    'border-[1.5px] border-[var(--ink-border)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--shadow-btn)] hover:bg-[var(--muted)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none',
  outline:
    'border-[1.5px] border-[var(--ink-border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]',
  ghost:
    'border-[1.5px] border-transparent bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
  accent:
    'border-[1.5px] border-[var(--ink-border)] bg-[var(--accent)] text-[#141415] font-medium shadow-[var(--shadow-btn)] hover:brightness-105 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none',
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
        'inline-flex items-center gap-2 font-medium transition-[background-color,border-color,color,opacity,transform] duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
