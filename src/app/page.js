'use client';

import SummaryCards from '@/components/dashboard/SummaryCards';
import BalanceChart from '@/components/dashboard/BalanceChart';
import SpendingPie from '@/components/dashboard/SpendingPie';
import RecentTxns from '@/components/dashboard/RecentTxns';
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
          Dashboard
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Quick overview of your finances
        </p>
      </div>

      {/* summary */}
      <SummaryCards />

      {/* charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceChart />
        </div>
        <SpendingPie />
      </div>

      {/* recent activity */}
      <RecentTxns />
    </div>
  );
}