import { useState, useMemo, useCallback, useEffect } from 'react';
import { SummaryDataPoint } from './summaryData';
import { useSummaryStore } from '@/store/summaryStore';

export const useSummarySection = () => {
  const { weeklyData, monthlyData, fetchSummaryData, loading } = useSummaryStore();
  const [selectedPeriod, setSelectedPeriod] = useState('Weekly');

  // Fetch summary data on mount
  useEffect(() => {
    fetchSummaryData();
  }, [fetchSummaryData]);

  const handlePeriodChange = useCallback((period: string) => {
    setSelectedPeriod(period);
  }, []);

  const chartData = useMemo<SummaryDataPoint[]>(() => {
    switch (selectedPeriod) {
      case 'Monthly':
        return monthlyData;
      case 'Weekly':
      default:
        return weeklyData;
    }
  }, [selectedPeriod, weeklyData, monthlyData]);

  return {
    selectedPeriod,
    chartData,
    loading,
    handlePeriodChange,
  };
};

