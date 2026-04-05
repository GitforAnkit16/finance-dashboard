'use client';

import { PieChart, Pie, ResponsiveContainer, Tooltip, Sector } from 'recharts';
import { useState } from 'react';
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

export default function SpendingPie() {
  const { state } = useApp();
  const [activeIndex, setActiveIndex] = useState(-1);

  const data = getSpendingByCategory(state.transactions);
  const total = data.reduce((sum, d) => sum + d.total, 0);

  return (
    <Card header="Spending by Category" className="animate-fade-in delay-4">
      <div className="flex flex-col items-center gap-5">
        {/* Pie Chart */}
        <div className="h-[200px] w-[200px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                dataKey="total"
                nameKey="label"
                onMouseEnter={(_, idx) => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(-1)}
                stroke="rgba(6,6,26,0.5)"
                strokeWidth={2}
                shape={(props) => {
                  const isActive = props.index === activeIndex;
                  const color = data[props.index]?.color;

                  return (
                    <Sector
                      {...props}
                      fill={color}
                      innerRadius={isActive ? props.innerRadius - 2 : props.innerRadius}
                      outerRadius={isActive ? props.outerRadius + 6 : props.outerRadius}
                      opacity={isActive ? 0.9 : 1}
                    />
                  );
                }}
              >
              </Pie>
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[var(--text-primary)] text-sm font-semibold"
              >
                {formatCurrency(total)}
              </text>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend — vertical list */}
        <div className="w-full space-y-2">
          {data.slice(0, 6).map((item) => {
            const pct = total ? ((item.total / total) * 100).toFixed(1) : 0;;
            return (
              <div key={item.category} className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: item.color }}
                  />
                  <span className="text-xs text-[var(--text-secondary)] truncate">
                    {item.label}
                  </span>
                </div>
                <span className="text-xs text-[var(--text-muted)] whitespace-nowrap ml-2">
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
