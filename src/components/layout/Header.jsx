'use client';

import { useApp } from '@/context/AppContext';
import { Shield, Eye, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const { state, actions } = useApp();
  const isAdmin = state.role === 'admin';

  return (
    <header className="sticky top-0 z-20 h-[var(--header-height)] flex items-center justify-between px-4 md:px-6 border-b border-[var(--glass-border)] bg-[rgba(6,6,26,0.85)] backdrop-blur-xl">
      {/* Left — Greeting */}
      <div className="flex flex-col">
        <h1 className="text-sm md:text-base font-semibold text-[var(--text-primary)]">
          Welcome back 👋
        </h1>
        <p className="text-xs text-[var(--text-muted)] hidden sm:block">
          Here&apos;s your financial overview
        </p>
      </div>

      {/* Right — Controls */}
      <div className="flex items-center gap-3">
        {/* Role Toggle */}
        <button
          onClick={() => actions.setRole(isAdmin ? 'viewer' : 'admin')}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer',
            isAdmin
              ? 'bg-gradient-to-r from-[rgba(99,102,241,0.15)] to-[rgba(139,92,246,0.1)] text-[var(--accent-indigo)] border border-[rgba(99,102,241,0.25)]'
              : 'bg-[rgba(255,255,255,0.04)] text-[var(--text-muted)] border border-[var(--border-secondary)]'
          )}
          aria-label="Toggle role"
        >
          {isAdmin ? <Shield size={14} /> : <Eye size={14} />}
          <span className="hidden sm:inline">{isAdmin ? 'Admin' : 'Viewer'}</span>
        </button>

       

        {/* Avatar */}
        <div
          className="flex items-center gap-2 cursor-default"
          title="User profile"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <span className="text-xs text-[var(--text-muted)] hidden sm:block">
            Ankit
          </span>
        </div>
      </div>
    </header>
  );
}
