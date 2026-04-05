'use client';

import { cn } from '@/lib/utils';

const variants = {
  primary:
    'bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white shadow-md hover:shadow-lg hover:shadow-[rgba(99,102,241,0.25)] active:scale-[0.97] hover:scale-[1.02] transition-transform',
  secondary:
    'bg-transparent border border-[var(--border-primary)] text-[var(--accent-indigo)] hover:bg-[rgba(99,102,241,0.08)] active:scale-[0.97] hover:scale-[1.02] transition-transform',
  danger:
    'bg-[rgba(244,63,94,0.12)] text-[#f43f5e] border border-[rgba(244,63,94,0.2)] hover:bg-[rgba(244,63,94,0.2)] active:scale-[0.97] hover:scale-[1.02] transition-transform',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[rgba(255,255,255,0.04)] active:scale-[0.97] hover:scale-[1.02] transition-transform',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-2.5 text-base rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer will-change-transform focus:outline-none focus:ring-2 focus:ring-[var(--accent-indigo)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:hover:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
