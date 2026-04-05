'use client';

import { cn } from '@/lib/utils';

const variants = {
  default: 'bg-[rgba(255,255,255,0.06)] text-[var(--text-secondary)]',
  income: 'bg-[rgba(16,185,129,0.12)] text-[#10b981]',
  expense: 'bg-[rgba(244,63,94,0.12)] text-[#f43f5e]',
  completed: 'bg-[rgba(16,185,129,0.12)] text-[#10b981]',
  pending: 'bg-[rgba(245,158,11,0.12)] text-[#f59e0b]',
  housing: 'bg-[rgba(99,102,241,0.12)] text-[#6366f1]',
  food: 'bg-[rgba(245,158,11,0.12)] text-[#f59e0b]',
  transport: 'bg-[rgba(6,182,212,0.12)] text-[#06b6d4]',
  shopping: 'bg-[rgba(236,72,153,0.12)] text-[#ec4899]',
  entertainment: 'bg-[rgba(139,92,246,0.12)] text-[#8b5cf6]',
  utilities: 'bg-[rgba(100,116,139,0.12)] text-[#94a3b8]',
  health: 'bg-[rgba(16,185,129,0.12)] text-[#10b981]',
  travel: 'bg-[rgba(244,63,94,0.12)] text-[#f43f5e]',
  education: 'bg-[rgba(59,130,246,0.12)] text-[#3b82f6]',
  subscriptions: 'bg-[rgba(168,85,247,0.12)] text-[#a855f7]',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap',
        variants[variant] || variants.default,
        className
      )}
    >
      {children}
    </span>
  );
}
