import { create } from 'zustand';

export interface ActivityDataItem {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  chartData: Array<{ value: number }>;
  dark?: boolean;
  icon?: React.ReactNode;
}

interface ActivityState {
  activityData: ActivityDataItem[];
  loading: boolean;
  error: string | null;
  fetchActivityData: () => Promise<void>;
}

export const useActivityStore = create<ActivityState>((set) => ({
  activityData: [],
  loading: false,
  error: null,

  fetchActivityData: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/activity');
      if (!response.ok) throw new Error('Failed to fetch activity data');
      const data = await response.json();
      set({ activityData: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },
}));

