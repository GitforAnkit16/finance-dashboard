'use client';

import { useApp } from '@/context/AppContext';
import { CATEGORIES } from '@/data/mockData';
import { RotateCcw } from 'lucide-react';

export default function TxnFilters() {
  const { state, actions } = useApp();
  const { filters } = state;

  const handleChange = (key, value) => {
    actions.setFilters({ [key]: value });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* category */}
      <select
        value={filters.category}
        onChange={(e) => handleChange('category', e.target.value)}
        className="select-field min-w-[140px]"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.filter((c) => c.id !== 'income').map((c) => (
          <option key={c.id} value={c.id}>
            {c.icon} {c.label}
          </option>
        ))}
      </select>

      {/* type */}
      <select
        value={filters.type}
        onChange={(e) => handleChange('type', e.target.value)}
        className="select-field min-w-[120px]"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* status */}
      <select
        value={filters.status}
        onChange={(e) => handleChange('status', e.target.value)}
        className="select-field min-w-[120px]"
      >
        <option value="all">All Status</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      {/* date range */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
          Date:
        </span>

        <div className="flex items-center gap-1 bg-[rgba(255,255,255,0.03)] px-2 py-1.5 rounded-lg">
          <input
            type="date"
            value={filters.from || ''}
            onChange={(e) => handleChange('from', e.target.value)}
            className="input-field text-xs min-w-[120px]"
          />
          <span className="text-[var(--text-muted)] text-xs">→</span>
          <input
            type="date"
            value={filters.to || ''}
            onChange={(e) => handleChange('to', e.target.value)}
            className="input-field text-xs min-w-[120px]"
          />
        </div>
      </div>

      {/* sort */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
          Sort:
        </span>
        <select
          value={`${filters.sortBy}-${filters.sortDir}`}
          onChange={(e) => {
            const [sortBy, sortDir] = e.target.value.split('-');
            actions.setFilters({ sortBy, sortDir });
          }}
          className="select-field min-w-[150px]"
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">High → Low</option>
          <option value="amount-asc">Low → High</option>
        </select>
      </div>

      {/* reset */}
      <button
        onClick={actions.resetFilters}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.04)] transition-colors"
      >
        <RotateCcw size={14} />
        Reset
      </button>
    </div>
  );
}