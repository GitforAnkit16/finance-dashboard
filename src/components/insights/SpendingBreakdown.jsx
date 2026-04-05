'use client';

import {BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,Cell,} from 'recharts';
import Card from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { getSpendingByCategory, formatCurrency } from '@/lib/utils';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0].payload;
  return (
    <div className="glass-card-static p-3 text-xs">
      <div className="flex items-center gap-2 mb-1">
        <span>{data.icon}</span>
        <span className="text-[var(--text-primary)] font-semibold">{data.label}</span>
      </div>
      <span className="text-[var(--text-secondary)]">{formatCurrency(data.total)}</span>
    </div>
  );
}

export default function SpendingBreakdown() {
  const { state } = useApp();
  const data = getSpendingByCategory(state.transactions);

  return (
    <Card header="Spending Breakdown" className="animate-fade-in delay-1">
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              horizontal={false}
            />
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickFormatter={(v) => formatCurrency(v)}
            />
            <YAxis
              type="category"
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              width={110}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Bar dataKey="total" radius={[0, 6, 6, 0]} barSize={20}>
              {data.map((entry) => (
                <Cell key={entry.category} fill={entry.color} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
