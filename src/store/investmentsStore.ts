import { create } from 'zustand';
import { Investment, PortfolioSnapshot, AssetAllocation } from '@/lib/investments-service';

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  count: number;
}

interface InvestmentsState {
  investments: Investment[];
  portfolioSummary: PortfolioSummary | null;
  assetAllocation: AssetAllocation[];
  snapshots: PortfolioSnapshot[];
  loading: boolean;
  error: string | null;
  selectedInvestment: Investment | null;

  // Actions
  fetchInvestments: (walletId?: string, type?: string) => Promise<void>;
  fetchPortfolioSummary: () => Promise<void>;
  fetchAssetAllocation: () => Promise<void>;
  fetchSnapshots: (limit?: number) => Promise<void>;
  createInvestment: (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt' | 'totalValue' | 'totalCost' | 'gainLoss' | 'gainLossPercent'>) => Promise<void>;
  updateInvestment: (id: string, updates: Partial<Investment>) => Promise<void>;
  deleteInvestment: (id: string) => Promise<void>;
  createSnapshot: () => Promise<void>;
  setSelectedInvestment: (investment: Investment | null) => void;
}

export const useInvestmentsStore = create<InvestmentsState>((set, get) => ({
  investments: [],
  portfolioSummary: null,
  assetAllocation: [],
  snapshots: [],
  loading: false,
  error: null,
  selectedInvestment: null,

  fetchInvestments: async (walletId, type) => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (walletId) params.set('walletId', walletId);
      if (type) params.set('type', type);

      const response = await fetch(`/api/investments?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch investments');
      const data = await response.json();
      set({ investments: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchPortfolioSummary: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/investments?summary=true');
      if (!response.ok) throw new Error('Failed to fetch portfolio summary');
      const data = await response.json();
      set({ portfolioSummary: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchAssetAllocation: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/investments?allocation=true');
      if (!response.ok) throw new Error('Failed to fetch asset allocation');
      const data = await response.json();
      set({ assetAllocation: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchSnapshots: async (limit) => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      if (limit) params.set('limit', limit.toString());

      const response = await fetch(`/api/investments/snapshots?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch snapshots');
      const data = await response.json();
      set({ snapshots: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  createInvestment: async (investment) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/investments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(investment),
      });

      if (!response.ok) throw new Error('Failed to create investment');
      await get().fetchInvestments();
      await get().fetchPortfolioSummary();
      await get().fetchAssetAllocation();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateInvestment: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/investments', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update investment');
      await get().fetchInvestments();
      await get().fetchPortfolioSummary();
      await get().fetchAssetAllocation();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  deleteInvestment: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/investments?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete investment');
      await get().fetchInvestments();
      await get().fetchPortfolioSummary();
      await get().fetchAssetAllocation();
      set({ loading: false, selectedInvestment: null });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  createSnapshot: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/investments/snapshots', { method: 'POST' });
      if (!response.ok) throw new Error('Failed to create snapshot');
      await get().fetchSnapshots();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  setSelectedInvestment: (investment) => {
    set({ selectedInvestment: investment });
  },
}));


