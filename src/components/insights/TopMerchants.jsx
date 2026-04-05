'use client';

import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { getTopMerchants, formatCurrency } from '@/lib/utils';

export default function TopMerchants() {
  const { state } = useApp();
  const merchants = getTopMerchants(state.transactions, 6);
  const maxTotal = merchants.length > 0 ? merchants[0].total : 1;

  return (
    <Card header="Top Merchants" className="animate-fade-in delay-3">
      <div className="space-y-4">
        {merchants.map((m, i) => {
          const pct = (m.total / maxTotal) * 100;
          return (
            <div key={m.merchant}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--text-muted)] w-5">
                    #{i + 1}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)] truncate max-w-[160px]">
                    {m.merchant}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-muted)]">
                    {m.count} txns
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {formatCurrency(m.total)}
                  </span>
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                    opacity: 1 - i * 0.12,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
