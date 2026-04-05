import { clsx } from 'clsx';

// Class merging
export function cn(...inputs) {
  return clsx(inputs);
}

//Currency Formatting (INR)
export function formatCurrency(amount, showSign = false) {
  if (amount === null || amount === undefined) return '₹0';

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, 
  }).format(Math.abs(amount));

  if (showSign && amount > 0) return `+${formatted}`;
  if (showSign && amount < 0) return `-${formatted}`;

  return formatted;
}

// Number Formatting to indian system
export function formatNumber(num) {
  if (!num) return '0';

  if (num >= 10000000) return `${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;

  return num.toString();
}

// Percentage Formatting
export function formatPercent(value) {
  if (!value) return '0%';
  return `${value.toFixed(1)}%`;
}

//Date Formatting 
export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateShort(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

//Category Helpers 
import { CATEGORIES } from '@/data/mockData';

export function getCategoryInfo(categoryId) {
  return (
    CATEGORIES.find((c) => c.id === categoryId) || {
      id: categoryId,
      label: categoryId,
      color: '#64748b',
      icon: '📋',
    }
  );
}

export function getCategoryColor(categoryId) {
  return getCategoryInfo(categoryId).color;
}

// Spending Analysis
export function getSpendingByCategory(transactions) {
  const spending = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      spending[t.category] = (spending[t.category] || 0) + t.amount;
    });

  return Object.entries(spending)
    .map(([category, total]) => ({
      category,
      total: Math.round(total),
      ...getCategoryInfo(category),
    }))
    .sort((a, b) => b.total - a.total);
}

export function getMonthlySpending(transactions, month) {
  return transactions.filter((t) => {
    const txnMonth = new Date(t.date + 'T00:00:00').getMonth();
    return t.type === 'expense' && txnMonth === month;
  });
}

export function getTopMerchants(transactions, limit = 5) {
  const merchants = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      if (!merchants[t.merchant]) {
        merchants[t.merchant] = {
          merchant: t.merchant,
          total: 0,
          count: 0,
        };
      }

      merchants[t.merchant].total += t.amount;
      merchants[t.merchant].count += 1;
    });

  return Object.values(merchants)
    .sort((a, b) => b.total - a.total)
    .slice(0, limit)
    .map((m) => ({
      ...m,
      total: Math.round(m.total),
    }));
}

//Filter / Sort 
export function filterTransactions(transactions, filters) {
  let result = [...transactions];

  // search
  if (filters.search) {
    const q = filters.search.toLowerCase();

    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.merchant.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  // category
  if (filters.category && filters.category !== 'all') {
    result = result.filter((t) => t.category === filters.category);
  }

  // type
  if (filters.type && filters.type !== 'all') {
    result = result.filter((t) => t.type === filters.type);
  }

  // status
  if (filters.status && filters.status !== 'all') {
    result = result.filter((t) => t.status === filters.status);
  }
// date range filter
if (filters.from) {
  result = result.filter((t) => t.date >= filters.from);
}

if (filters.to) {
  result = result.filter((t) => t.date <= filters.to);
}
  // sorting
  const sortKey = filters.sortBy || 'date';
  const sortDir = filters.sortDir || 'desc';

  result.sort((a, b) => {
    let aVal = a[sortKey];
    let bVal = b[sortKey];

    if (sortKey === 'date') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }

    if (sortKey === 'amount') {
      aVal = Number(aVal);
      bVal = Number(bVal);
    }

    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;

    return 0;
  });

  return result;
}

// ID Generator 
export function generateId() {
  return Date.now();
}

//Summary generator
export function getSummary(transactions) {
  let income = 0;
  let expenses = 0;

  transactions.forEach((t) => {
    if (t.type === 'income') income += t.amount;
    else expenses += t.amount;
  });

  const balance = income - expenses;
  const savingsRate = income ? (balance / income) * 100 : 0;

  return {
    totalBalance: balance,
    monthlyIncome: income,
    monthlyExpenses: expenses,
    savingsRate,
  };
}