import { create } from 'zustand';
import { DashboardWidget, DashboardLayout } from '@/lib/dashboard-customization-service';

interface DashboardCustomizationState {
  widgets: DashboardWidget[];
  layouts: DashboardLayout[];
  defaultLayout: DashboardLayout | null;
  loading: boolean;
  error: string | null;

  // Actions
  fetchWidgets: (userId?: string) => Promise<void>;
  createWidget: (widget: Omit<DashboardWidget, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateWidget: (id: string, updates: Partial<DashboardWidget>) => Promise<void>;
  deleteWidget: (id: string) => Promise<void>;
  reorderWidgets: (userId: string, widgetIds: string[]) => Promise<void>;
  fetchLayouts: (userId?: string) => Promise<void>;
  fetchDefaultLayout: (userId?: string) => Promise<void>;
  createLayout: (layout: Omit<DashboardLayout, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateLayout: (id: string, updates: Partial<DashboardLayout>) => Promise<void>;
  deleteLayout: (id: string) => Promise<void>;
}

export const useDashboardCustomizationStore = create<DashboardCustomizationState>((set, get) => ({
  widgets: [],
  layouts: [],
  defaultLayout: null,
  loading: false,
  error: null,

  fetchWidgets: async (userId = 'default') => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/dashboard/widgets?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch widgets');
      const data = await response.json();
      set({ widgets: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  createWidget: async (widget) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/dashboard/widgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(widget),
      });

      if (!response.ok) throw new Error('Failed to create widget');
      await get().fetchWidgets(widget.userId);
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateWidget: async (id, updates) => {
    try {
      const response = await fetch('/api/dashboard/widgets', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update', id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update widget');
      await get().fetchWidgets();
    } catch (error) {
      console.error('Error updating widget:', error);
    }
  },

  deleteWidget: async (id) => {
    try {
      const response = await fetch(`/api/dashboard/widgets?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete widget');
      await get().fetchWidgets();
    } catch (error) {
      console.error('Error deleting widget:', error);
    }
  },

  reorderWidgets: async (userId, widgetIds) => {
    try {
      const response = await fetch('/api/dashboard/widgets', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reorder', userId, widgetIds }),
      });

      if (!response.ok) throw new Error('Failed to reorder widgets');
      await get().fetchWidgets(userId);
    } catch (error) {
      console.error('Error reordering widgets:', error);
    }
  },

  fetchLayouts: async (userId = 'default') => {
    try {
      const response = await fetch(`/api/dashboard/layouts?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch layouts');
      const data = await response.json();
      set({ layouts: data });
    } catch (error) {
      console.error('Error fetching layouts:', error);
    }
  },

  fetchDefaultLayout: async (userId = 'default') => {
    try {
      const response = await fetch(`/api/dashboard/layouts?userId=${userId}&default=true`);
      if (!response.ok) {
        // No default layout found, that's okay
        set({ defaultLayout: null });
        return;
      }
      const data = await response.json();
      set({ defaultLayout: data });
    } catch (error) {
      console.error('Error fetching default layout:', error);
    }
  },

  createLayout: async (layout) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/dashboard/layouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(layout),
      });

      if (!response.ok) throw new Error('Failed to create layout');
      await get().fetchLayouts(layout.userId);
      if (layout.isDefault) {
        await get().fetchDefaultLayout(layout.userId);
      }
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateLayout: async (id, updates) => {
    try {
      const response = await fetch('/api/dashboard/layouts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update layout');
      await get().fetchLayouts();
      if (updates.isDefault) {
        await get().fetchDefaultLayout();
      }
    } catch (error) {
      console.error('Error updating layout:', error);
    }
  },

  deleteLayout: async (id) => {
    try {
      const response = await fetch(`/api/dashboard/layouts?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete layout');
      await get().fetchLayouts();
    } catch (error) {
      console.error('Error deleting layout:', error);
    }
  },
}));


