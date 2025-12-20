import { create } from 'zustand';
import { FinancialInsight } from '@/lib/insights-service';

interface InsightsState {
  insights: FinancialInsight[];
  unreadCount: number;
  loading: boolean;
  error: string | null;

  // Actions
  fetchInsights: (userId?: string, unreadOnly?: boolean) => Promise<void>;
  generateInsights: (userId?: string) => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: (userId?: string) => Promise<void>;
  deleteInsight: (id: string) => Promise<void>;
  getUnreadCount: (userId?: string) => Promise<void>;
}

export const useInsightsStore = create<InsightsState>((set, get) => ({
  insights: [],
  unreadCount: 0,
  loading: false,
  error: null,

  fetchInsights: async (userId = 'default', unreadOnly = false) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/insights?userId=${userId}&unreadOnly=${unreadOnly}`);
      if (!response.ok) throw new Error('Failed to fetch insights');
      const data = await response.json();
      set({ insights: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  generateInsights: async (userId = 'default') => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/insights?generate=true&userId=${userId}`);
      if (!response.ok) throw new Error('Failed to generate insights');
      const data = await response.json();
      await get().fetchInsights(userId);
      set({ loading: false });
      return data;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  markAsRead: async (id) => {
    try {
      const response = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markAsRead', id }),
      });

      if (!response.ok) throw new Error('Failed to mark insight as read');
      await get().fetchInsights();
      await get().getUnreadCount();
    } catch (error) {
      console.error('Error marking insight as read:', error);
    }
  },

  markAllAsRead: async (userId = 'default') => {
    try {
      const response = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markAllAsRead', userId }),
      });

      if (!response.ok) throw new Error('Failed to mark all as read');
      await get().fetchInsights(userId);
      await get().getUnreadCount(userId);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  },

  deleteInsight: async (id) => {
    try {
      const response = await fetch(`/api/insights?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete insight');
      await get().fetchInsights();
      await get().getUnreadCount();
    } catch (error) {
      console.error('Error deleting insight:', error);
    }
  },

  getUnreadCount: async (userId = 'default') => {
    try {
      const response = await fetch(`/api/insights?userId=${userId}&unreadOnly=true`);
      if (!response.ok) throw new Error('Failed to fetch unread count');
      const data = await response.json();
      set({ unreadCount: data.length });
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  },
}));


