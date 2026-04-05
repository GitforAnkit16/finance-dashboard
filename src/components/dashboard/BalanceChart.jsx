'use client';

import {AreaChart,Area,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer} from 'recharts';
import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

// Tooltip to show information while you hover over the chart
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="glass-card-static p-3 text-xs min-w-[160px]">
      <p className="text-[var(--text-secondary)] font-medium mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="text-[var(--text-muted)] capitalize">{entry.dataKey}</span>
          </div>
          <span className="text-[var(--text-primary)] font-semibold">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
// Function for balance trend chart
export default function BalanceChart() {
  const { state } = useApp();
  const monthlyDataMap = {};

  state.transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString('default', { month: 'short' });

    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = { month, income: 0, expenses: 0, balance: 0 };
    }

    if (t.type === 'income') {
      monthlyDataMap[month].income += t.amount;
    } else {
      monthlyDataMap[month].expenses += t.amount;
    }

    monthlyDataMap[month].balance =
      monthlyDataMap[month].income - monthlyDataMap[month].expenses;
  });

  const data = Object.values(monthlyDataMap);

  return (
    <Card header="Balance Trend" className="animate-fade-in delay-3">
      <div className="h-[300px] -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={(v) => `Rs. ${(v / 1000).toFixed(0)}K`}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#balanceGrad)"
              dot={false}
              activeDot={{ r: 5, fill: '#6366f1', stroke: '#0d0d2b', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              strokeWidth={1.5}
              fill="url(#incomeGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#10b981', stroke: '#0d0d2b', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
