'use client';

import { useApp } from '@/context/AppContext';

export default function SmartInsight() {
  const { state } = useApp();

  const expenses = state.transactions.filter(t => t.type === 'expense');

  const total = expenses.reduce((s, t) => s + t.amount, 0);

  const byCategory = {};
  expenses.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });

  const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  if (!top) return null;

  const percent = ((top[1] / total) * 100).toFixed(1);

  return (
    <div className="glass-card-static p-4 text-sm">
      You are spending most on <b>{top[0]}</b> (
      <b>{percent}%</b> of total expenses)
    </div>
  );
}