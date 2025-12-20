import { create } from 'zustand';
import {
  IncomeExpenseReport,
  CategoryBreakdown,
  CashFlowReport,
  ProfitLossReport,
  SavedReport,
  ReportFilters,
} from '@/lib/reports-service';

interface ReportsState {
  // Current report data
  incomeExpenseReport: IncomeExpenseReport | null;
  categoryBreakdown: CategoryBreakdown[] | null;
  cashFlowReport: CashFlowReport | null;
  profitLossReport: ProfitLossReport | null;
  
  // Saved reports
  savedReports: SavedReport[];
  
  // UI state
  loading: boolean;
  error: string | null;
  selectedReportType: string | null;
  filters: ReportFilters;
  
  // Actions
  setFilters: (filters: ReportFilters) => void;
  setSelectedReportType: (type: string | null) => void;
  fetchIncomeExpenseReport: (filters?: ReportFilters) => Promise<void>;
  fetchCategoryBreakdown: (filters?: ReportFilters) => Promise<void>;
  fetchCashFlowReport: (startDate: string, endDate: string) => Promise<void>;
  fetchProfitLossReport: (startDate: string, endDate: string) => Promise<void>;
  fetchSavedReports: () => Promise<void>;
  saveReport: (report: Omit<SavedReport, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteSavedReport: (id: string) => Promise<void>;
  clearReports: () => void;
}

export const useReportsStore = create<ReportsState>((set, get) => ({
  incomeExpenseReport: null,
  categoryBreakdown: null,
  cashFlowReport: null,
  profitLossReport: null,
  savedReports: [],
  loading: false,
  error: null,
  selectedReportType: null,
  filters: {},

  setFilters: (filters) => {
    set({ filters });
  },

  setSelectedReportType: (type) => {
    set({ selectedReportType: type });
  },

  fetchIncomeExpenseReport: async (filters) => {
    set({ loading: true, error: null });
    try {
      const activeFilters = filters || get().filters;
      const params = new URLSearchParams();
      params.set('type', 'income_expense');
      
      if (activeFilters.startDate) params.set('startDate', activeFilters.startDate);
      if (activeFilters.endDate) params.set('endDate', activeFilters.endDate);
      if (activeFilters.walletIds?.length) params.set('walletIds', activeFilters.walletIds.join(','));
      if (activeFilters.categories?.length) params.set('categories', activeFilters.categories.join(','));
      if (activeFilters.types?.length) params.set('types', activeFilters.types.join(','));
      if (activeFilters.statuses?.length) params.set('statuses', activeFilters.statuses.join(','));

      const response = await fetch(`/api/reports?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch income/expense report');
      const data = await response.json();
      set({ incomeExpenseReport: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchCategoryBreakdown: async (filters) => {
    set({ loading: true, error: null });
    try {
      const activeFilters = filters || get().filters;
      const params = new URLSearchParams();
      params.set('type', 'category_breakdown');
      
      if (activeFilters.startDate) params.set('startDate', activeFilters.startDate);
      if (activeFilters.endDate) params.set('endDate', activeFilters.endDate);
      if (activeFilters.walletIds?.length) params.set('walletIds', activeFilters.walletIds.join(','));
      if (activeFilters.types?.length) params.set('types', activeFilters.types.join(','));
      if (activeFilters.categories?.length) params.set('categories', activeFilters.categories.join(','));

      const response = await fetch(`/api/reports?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch category breakdown');
      const data = await response.json();
      set({ categoryBreakdown: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchCashFlowReport: async (startDate, endDate) => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      params.set('type', 'cash_flow');
      params.set('startDate', startDate);
      params.set('endDate', endDate);

      const response = await fetch(`/api/reports?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch cash flow report');
      const data = await response.json();
      set({ cashFlowReport: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchProfitLossReport: async (startDate, endDate) => {
    set({ loading: true, error: null });
    try {
      const params = new URLSearchParams();
      params.set('type', 'profit_loss');
      params.set('startDate', startDate);
      params.set('endDate', endDate);

      const response = await fetch(`/api/reports?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch profit/loss report');
      const data = await response.json();
      set({ profitLossReport: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchSavedReports: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/reports/saved');
      if (!response.ok) throw new Error('Failed to fetch saved reports');
      const data = await response.json();
      set({ savedReports: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  saveReport: async (report) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save', ...report }),
      });
      if (!response.ok) throw new Error('Failed to save report');
      await get().fetchSavedReports();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  deleteSavedReport: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/reports?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete report');
      await get().fetchSavedReports();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  clearReports: () => {
    set({
      incomeExpenseReport: null,
      categoryBreakdown: null,
      cashFlowReport: null,
      profitLossReport: null,
      selectedReportType: null,
      filters: {},
    });
  },
}));


