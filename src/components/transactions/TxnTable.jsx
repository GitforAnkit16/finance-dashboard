'use client';

import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import  Badge  from '@/components/ui/Badge';
import {
  formatCurrency,
  formatDate,
  getCategoryInfo,
  filterTransactions,
} from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Pencil, Trash2 } from 'lucide-react';

const PAGE_SIZE = 10;

export default function TxnTable({ onEdit }) {
  const { state, actions } = useApp();
  const [page, setPage] = useState(0);

  const isAdmin = state.role === 'admin';


  const filtered = useMemo(() => {
    return filterTransactions(state.transactions, state.filters);
  }, [state.transactions, state.filters]);


  useEffect(() => {
    setPage(0);
  }, [state.filters]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const pageData = filtered.slice(
    page * PAGE_SIZE,
    (page + 1) * PAGE_SIZE
  );


  if (!filtered.length) {
    return (
      <div className="glass-card-static p-10 text-center">
        <p className="text-sm text-[var(--text-muted)]">
          No transactions found. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card-static overflow-hidden">
      {/* table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border-secondary)]">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase">
                Transaction
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] hidden md:table-cell">
                Category
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] hidden sm:table-cell">
                Date
              </th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-[var(--text-muted)]">
                Amount
              </th>
              <th className="text-center px-5 py-3 text-xs font-semibold text-[var(--text-muted)] hidden lg:table-cell">
                Status
              </th>
              {isAdmin && (
                <th className="text-center px-5 py-3 text-xs font-semibold text-[var(--text-muted)] w-[100px]">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border-secondary)]">
            {pageData.map((txn) => {
              const cat = getCategoryInfo(txn.category);
              const isIncome = txn.type === 'income';

              return (
                <tr
                  key={txn.id}
                  onClick={() => isAdmin && onEdit(txn)}
                  className="cursor-pointer hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                >
                  {/* transaction */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm bg-[rgba(255,255,255,0.04)]">
                        {cat.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-[var(--text-primary)] truncate">
                          {txn.description}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] truncate">
                          {txn.merchant}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* category */}
                  <td className="px-5 py-3.5 hidden md:table-cell">
                    <Badge variant={txn.category}>{cat.label}</Badge>
                  </td>

                  {/* date */}
                  <td className="px-5 py-3.5 text-[var(--text-secondary)] hidden sm:table-cell">
                    {formatDate(txn.date)}
                  </td>

                  {/* amount */}
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <span
                        className={`font-semibold ${
                          isIncome
                            ? 'text-[#10b981]'
                            : 'text-[var(--text-primary)]'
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
                  </td>

                  {/* status */}
                  <td className="px-5 py-3.5 text-center hidden lg:table-cell">
                    <Badge variant={txn.status}>
                      {txn.status.charAt(0).toUpperCase() +
                        txn.status.slice(1)}
                    </Badge>
                  </td>

                  {/* actions */}
                  {isAdmin && (
                    <td
                      className="px-5 py-3.5"
                      onClick={(e) => e.stopPropagation()} 
                    >
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(txn)}
                          className="p-1.5 rounded-lg hover:bg-[rgba(99,102,241,0.1)] text-[var(--text-muted)] hover:text-[var(--accent-indigo)] transition-colors"
                        >
                          <Pencil size={14} />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm('Delete this transaction?')) {
                              actions.deleteTransaction(txn.id);
                            }
                          }}
                          className="p-1.5 rounded-lg hover:bg-[rgba(244,63,94,0.1)] text-[var(--text-muted)] hover:text-[#f43f5e] transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--border-secondary)]">
          <span className="text-xs text-[var(--text-muted)]">
            Showing {page * PAGE_SIZE + 1}–
            {Math.min((page + 1) * PAGE_SIZE, filtered.length)} of{' '}
            {filtered.length}
          </span>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                  page === i
                    ? 'bg-[var(--accent-indigo)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.04)]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}