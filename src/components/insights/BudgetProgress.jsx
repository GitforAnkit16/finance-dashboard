'use client';

import Card from '@/components/ui/Card';
import { BUDGETS } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { getCategoryInfo } from '@/lib/utils';

export default function BudgetProgress() {
  return (
    <Card header="Budget Overview" className="animate-fade-in delay-4" style={{ opacity: 0 }}>
      <div className="space-y-4">
        {BUDGETS.map((b) => {
          const pct = Math.min((b.spent / b.allocated) * 100, 100);
          const overBudget = b.spent > b.allocated;
          const cat = getCategoryInfo(b.category);
          {/* green — under 75%, red — 90%+, amber — 75-90%  */}
          let barColor = '#10b981'; 
          if (pct >= 90) barColor = '#f43f5e'; 
          else if (pct >= 75) barColor = '#f59e0b';  

          return (
            <div key={b.category}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-base">{cat.icon}</span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {b.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--text-muted)]">
                    {formatCurrency(b.spent)} / {formatCurrency(b.allocated)}
                  </span>
                  {overBudget && (
                    <span className="text-[10px] font-bold text-[#f43f5e] bg-[rgba(244,63,94,0.12)] px-1.5 py-0.5 rounded-full">
                      OVER
                    </span>
                  )}
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct}%`,
                    background: barColor,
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
