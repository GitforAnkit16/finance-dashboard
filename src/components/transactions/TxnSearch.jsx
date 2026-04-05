'use client';

import { Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function TxnSearch() {
  const { state, actions } = useApp();

  return (
    <div className="relative flex-1 min-w-[200px]">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
      />
      <input
        type="text"
        placeholder="Search transactions..."
        value={state.filters.search}
        onChange={(e) => actions.setFilters({ search: e.target.value })}
        className="input-field pl-9"
        id="txn-search"
      />
    </div>
  );
}
