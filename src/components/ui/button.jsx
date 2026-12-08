import { cn } from '../../lib/utils';

const variants = {
  default:
    'bg-[#F26B27] text-[#111111] font-semibold tactile-pill hover:brightness-105',
  secondary:
    'bg-[var(--card)] text-[var(--foreground)] font-medium tactile-pill hover:bg-[var(--muted)]',
  outline:
    'bg-[var(--card)] text-[var(--foreground)] font-medium tactile-pill hover:bg-[var(--muted)]',
  ghost:
    'border-[1.5px] border-transparent rounded-full bg-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
  accent:
    'bg-[#F26B27] text-[#111111] font-semibold tactile-pill hover:brightness-105',
};

const sizes = {
  sm: 'h-8 px-3.5 text-xs',
  default: 'h-9 px-4 text-[13px]',
  icon: 'h-9 w-9 p-0 justify-center',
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
        'inline-flex items-center gap-2 cursor-pointer disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
