'use client';

import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { formatCurrency, formatDateShort, getCategoryInfo } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Link from 'next/link';

export default function RecentTxns() {
  const { state } = useApp();

  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <Card
      padding="none"
      className="animate-fade-in delay-5"
      style={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between px-5 lg:px-6 pt-5 lg:pt-6 pb-3">
        <h3 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
          Recent Transactions
        </h3>
        <Link
          href="/transactions"
          className="text-xs text-[var(--accent-indigo)] hover:underline"
        >
          View All →
        </Link>
      </div>
      <div className="divide-y divide-[var(--border-secondary)]">
        {recent.map((txn) => {
          const cat = getCategoryInfo(txn.category);
          const isIncome = txn.type === 'income';
          return (
            <div
              key={txn.id}
              className="flex items-center justify-between px-5 lg:px-6 py-3 hover:bg-[rgba(255,255,255,0.02)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base bg-[rgba(255,255,255,0.04)] shrink-0">
                  {cat.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {txn.description}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] truncate">
                    {txn.merchant} · {formatDateShort(txn.date)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span
                  className={`text-sm font-semibold ${
                    isIncome ? 'text-[#10b981]' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {isIncome ? '+' : '-'}
                  {formatCurrency(txn.amount)}
                </span>
                {isIncome ? (
                  <ArrowUpRight size={14} className="text-[#10b981]" />
                ) : (
                  <ArrowDownRight size={14} className="text-[#f43f5e]" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
