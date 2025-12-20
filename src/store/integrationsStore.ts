import { create } from 'zustand';
import { Integration, IntegrationLog } from '@/lib/integrations-service';

interface IntegrationsState {
  integrations: Integration[];
  logs: Record<string, IntegrationLog[]>;
  availableProviders: Array<{ name: string; type: Integration['type']; description: string; icon?: string }>;
  loading: boolean;
  error: string | null;

  // Actions
  fetchIntegrations: (userId?: string) => Promise<void>;
  fetchIntegration: (id: string) => Promise<Integration | null>;
  createIntegration: (integration: Omit<Integration, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateIntegration: (id: string, updates: Partial<Integration>) => Promise<void>;
  deleteIntegration: (id: string) => Promise<void>;
  syncIntegration: (id: string) => Promise<{ success: boolean; message: string; data?: any }>;
  fetchLogs: (integrationId: string) => Promise<void>;
  fetchAvailableProviders: (type?: Integration['type']) => Promise<void>;
}

export const useIntegrationsStore = create<IntegrationsState>((set, get) => ({
  integrations: [],
  logs: {},
  availableProviders: [],
  loading: false,
  error: null,

  fetchIntegrations: async (userId = 'default') => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/integrations?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch integrations');
      const data = await response.json();
      set({ integrations: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchIntegration: async (id) => {
    try {
      const response = await fetch(`/api/integrations?id=${id}`);
      if (!response.ok) throw new Error('Failed to fetch integration');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching integration:', error);
      return null;
    }
  },

  createIntegration: async (integration) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/integrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(integration),
      });

      if (!response.ok) throw new Error('Failed to create integration');
      await get().fetchIntegrations(integration.userId);
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateIntegration: async (id, updates) => {
    try {
      const response = await fetch('/api/integrations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update integration');
      await get().fetchIntegrations();
    } catch (error) {
      console.error('Error updating integration:', error);
    }
  },

  deleteIntegration: async (id) => {
    try {
      const response = await fetch(`/api/integrations?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete integration');
      await get().fetchIntegrations();
    } catch (error) {
      console.error('Error deleting integration:', error);
    }
  },

  syncIntegration: async (id) => {
    try {
      const response = await fetch('/api/integrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sync: true, id }),
      });

      if (!response.ok) throw new Error('Failed to sync integration');
      const result = await response.json();
      await get().fetchIntegrations();
      await get().fetchLogs(id);
      return result;
    } catch (error) {
      console.error('Error syncing integration:', error);
      return { success: false, message: error instanceof Error ? error.message : 'Unknown error' };
    }
  },

  fetchLogs: async (integrationId) => {
    try {
      const response = await fetch(`/api/integrations/logs?integrationId=${integrationId}`);
      if (!response.ok) throw new Error('Failed to fetch logs');
      const data = await response.json();
      set((state) => ({
        logs: { ...state.logs, [integrationId]: data },
      }));
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  },

  fetchAvailableProviders: async (type) => {
    try {
      const url = type
        ? `/api/integrations?providers=true&type=${type}`
        : '/api/integrations?providers=true';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch providers');
      const data = await response.json();
      set({ availableProviders: data });
    } catch (error) {
      console.error('Error fetching providers:', error);
    }
  },
}));


