import { create } from 'zustand';
import { SummaryDataPoint, SummaryMetric, AverageCard } from '@/components/dashboard/summary/summaryData';

interface SummaryState {
  weeklyData: SummaryDataPoint[];
  monthlyData: SummaryDataPoint[];
  metrics: SummaryMetric[];
  averageCards: AverageCard[];
  loading: boolean;
  error: string | null;
  fetchSummaryData: () => Promise<void>;
}

export const useSummaryStore = create<SummaryState>((set) => ({
  weeklyData: [],
  monthlyData: [],
  metrics: [],
  averageCards: [],
  loading: false,
  error: null,

  fetchSummaryData: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/summary');
      if (!response.ok) throw new Error('Failed to fetch summary data');
      const data = await response.json();
      set({
        weeklyData: data.weekly || [],
        monthlyData: data.monthly || [],
        metrics: data.metrics || [],
        averageCards: data.averageCards || [],
        loading: false,
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },
}));

