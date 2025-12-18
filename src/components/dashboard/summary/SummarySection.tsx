"use client";

import { SummaryHeader } from "./SummaryHeader";
import { SummaryMetrics } from "./SummaryMetrics";
import { SummaryChart } from "./SummaryChart";
import { AverageCards } from "./AverageCards";
import { useSummarySection } from "./useSummarySection";
import { useSummaryStore } from "@/store/summaryStore";
import { text, cn } from '@/lib/theme';

export const SummarySection = () => {
  const { selectedPeriod, chartData, loading, handlePeriodChange } = useSummarySection();
  const { metrics, averageCards } = useSummaryStore();

  if (loading) {
    return <div className={cn('space-y-4', text.primary)}>Loading summary data...</div>;
  }

  // Show empty state if no data
  if (!chartData || chartData.length === 0) {
    return (
      <div className="space-y-4">
        <SummaryHeader onPeriodChange={handlePeriodChange} />
        <div className={cn('text-center py-8', text.tertiary)}>No summary data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SummaryHeader onPeriodChange={handlePeriodChange} />

      {metrics && metrics.length > 0 && <SummaryMetrics metrics={metrics} />}

      <SummaryChart data={chartData} showExpenses={true} showSavings={true} />

      {averageCards && averageCards.length > 0 && <AverageCards cards={averageCards} columns={4} />}
    </div>
  );
};

