'use client';

import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { getSummary } from '@/lib/utils';
import { formatCurrency, formatPercent } from '@/lib/utils';

export default function SummaryCards() {
  const { state } = useApp();
  const summary = getSummary(state.transactions);
  {/*Cards for dashbaord */}
  const cards = [
    {
      label: 'Total Balance',
      value: summary.totalBalance,
      format: 'currency',
      icon: Wallet,
      gradient: 'from-[#6366f1] to-[#8b5cf6]',
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      label: 'Monthly Income',
      value: summary.monthlyIncome,
      format: 'currency',
      icon: TrendingUp,
      gradient: 'from-[#10b981] to-[#06b6d4]',
      change: '+8.3%',
      changeType: 'positive',
    },
    {
      label: 'Monthly Expenses',
      value: summary.monthlyExpenses,
      format: 'currency',
      icon: TrendingDown,
      gradient: 'from-[#f43f5e] to-[#f59e0b]',
      change: '-3.2%',
      changeType: 'positive',
    },
    {
      label: 'Savings Rate',
      value: summary.savingsRate,
      format: 'percent',
      icon: PiggyBank,
      gradient: 'from-[#06b6d4] to-[#6366f1]',
      change: '+5.1%',
      changeType: 'positive',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.label}
            className={`animate-fade-in delay-${i + 1}`}
            style={{ opacity: 0 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">
                  {card.label}
                </span>
                <span className="text-2xl font-bold text-[var(--text-primary)]">
                  {card.format === 'currency'
                    ? formatCurrency(card.value)
                    : formatPercent(card.value)}
                </span>
                <span
                  className={`text-xs font-medium ${
                    card.changeType === 'positive'
                      ? 'text-[#10b981]'
                      : 'text-[#f43f5e]'
                  }`}
                >
                  {card.change} from last month
                </span>
              </div>
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg`}
              >
                <Icon size={20} className="text-white" />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
