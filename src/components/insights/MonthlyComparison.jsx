'use client';

import {BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,Legend} from 'recharts';
import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/utils';

{/* Custom Tool tip for hovering */}
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="glass-card-static p-3 text-xs min-w-[150px]">
      <p className="text-[var(--text-secondary)] font-medium mb-2">{label} </p>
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
{/* Get the value and the colour from the payload */}
function CustomLegend({ payload }) {
  return (
    <div className="flex items-center justify-center gap-6 mt-2">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-2">
          <div
            className="w-2.5 h-2.5 rounded-sm"
            style={{ background: entry.color }}
          />
          <span className="text-xs text-[var(--text-secondary)] capitalize">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}
{/* Function for monthly comparison */}
export default function MonthlyComparison() {
  const { state } = useApp();

  const monthlyDataMap = {};

  state.transactions.forEach((t) => {
    const date = new Date(t.date);
    const month = date.toLocaleString('default', { month: 'short' });

    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = { month, income: 0, expenses: 0 };
    }

    if (t.type === 'income') {
      monthlyDataMap[month].income += t.amount;
    } else {
      monthlyDataMap[month].expenses += t.amount;
    }
  });

  const data = Object.values(monthlyDataMap).sort(
    (a, b) =>
      new Date(`2024 ${a.month}`) - new Date(`2024 ${b.month}`)
  );

  return (
    <Card header="Monthly Income vs Expenses" className="animate-fade-in delay-2">
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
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
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickFormatter={(v) => `Rs. ${(v / 1000).toFixed(0)}K`}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Legend content={<CustomLegend />} />
            <Bar
              dataKey="income"
              fill="#10b981"
              fillOpacity={0.75}
              radius={[4, 4, 0, 0]}
              barSize={14}
            />
            <Bar
              dataKey="expenses"
              fill="#f43f5e"
              fillOpacity={0.75}
              radius={[4, 4, 0, 0]}
              barSize={14}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
