'use client';

import SpendingBreakdown from '@/components/insights/SpendingBreakdown';
import MonthlyComparison from '@/components/insights/MonthlyComparison';
import TopMerchants from '@/components/insights/TopMerchants';
import BudgetProgress from '@/components/insights/BudgetProgress';
import SmartInsight from '@/components/insights/SmartInsights';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
          Insights
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Understand where your money is going and how your spending is changing
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/*Chart showing the breakdown of your spending based on categories*/}
        <SpendingBreakdown />
        {/*Chart showing your monthly wise income and expenses*/}
        <MonthlyComparison />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/*Chart showing where are you spending the most amount of money*/}
        <TopMerchants />
         {/*Chart showing the overview of budget vs expenditure*/}
        <BudgetProgress />
      </div>
      <SmartInsight />
    </div>
  );
}
