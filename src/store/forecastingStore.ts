import { create } from 'zustand';
import { Forecast, ForecastScenario, Projection } from '@/lib/forecasting-service';

interface ForecastingState {
  forecasts: Forecast[];
  scenarios: ForecastScenario[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchForecasts: (userId?: string) => Promise<void>;
  fetchForecast: (id: string) => Promise<Forecast | null>;
  createForecast: (forecast: Omit<Forecast, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateForecast: (id: string, updates: Partial<Forecast>) => Promise<void>;
  deleteForecast: (id: string) => Promise<void>;
  generateProjections: (
    baseAmount: number,
    growthRate: number,
    startDate: string,
    endDate: string,
    period: Forecast['period']
  ) => Promise<Projection[]>;
  calculateCashFlow: (incomeForecastId: string, expenseForecastId: string) => Promise<Projection[]>;
  analyzeHistoricalTrend: (type: 'income' | 'expense', months?: number) => Promise<any>;
  fetchScenarios: (forecastId: string) => Promise<void>;
  createScenario: (scenario: Omit<ForecastScenario, 'id' | 'createdAt'>) => Promise<void>;
  deleteScenario: (id: string) => Promise<void>;
}

export const useForecastingStore = create<ForecastingState>((set, get) => ({
  forecasts: [],
  scenarios: [],
  loading: false,
  error: null,

  fetchForecasts: async (userId = 'default') => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/forecasts?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch forecasts');
      const data = await response.json();
      set({ forecasts: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchForecast: async (id) => {
    try {
      const response = await fetch(`/api/forecasts?id=${id}`);
      if (!response.ok) throw new Error('Failed to fetch forecast');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      return null;
    }
  },

  createForecast: async (forecast) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/forecasts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(forecast),
      });

      if (!response.ok) throw new Error('Failed to create forecast');
      await get().fetchForecasts(forecast.userId);
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  updateForecast: async (id, updates) => {
    try {
      const response = await fetch('/api/forecasts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update forecast');
      await get().fetchForecasts();
    } catch (error) {
      console.error('Error updating forecast:', error);
    }
  },

  deleteForecast: async (id) => {
    try {
      const response = await fetch(`/api/forecasts?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete forecast');
      await get().fetchForecasts();
    } catch (error) {
      console.error('Error deleting forecast:', error);
    }
  },

  generateProjections: async (baseAmount, growthRate, startDate, endDate, period) => {
    try {
      const response = await fetch('/api/forecasts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          generate: true,
          baseAmount,
          growthRate,
          startDate,
          endDate,
          period,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate projections');
      const data = await response.json();
      return data.projections;
    } catch (error) {
      console.error('Error generating projections:', error);
      return [];
    }
  },

  calculateCashFlow: async (incomeForecastId, expenseForecastId) => {
    try {
      const response = await fetch('/api/forecasts/cash-flow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incomeForecastId, expenseForecastId }),
      });

      if (!response.ok) throw new Error('Failed to calculate cash flow');
      const data = await response.json();
      return data.projections;
    } catch (error) {
      console.error('Error calculating cash flow:', error);
      return [];
    }
  },

  analyzeHistoricalTrend: async (type, months = 12) => {
    try {
      const response = await fetch(`/api/forecasts?analyze=true&type=${type}&months=${months}`);
      if (!response.ok) throw new Error('Failed to analyze historical trend');
      return await response.json();
    } catch (error) {
      console.error('Error analyzing historical trend:', error);
      return { average: 0, trend: 0, growthRate: 0 };
    }
  },

  fetchScenarios: async (forecastId) => {
    try {
      const response = await fetch(`/api/forecasts/scenarios?forecastId=${forecastId}`);
      if (!response.ok) throw new Error('Failed to fetch scenarios');
      const data = await response.json();
      set({ scenarios: data });
    } catch (error) {
      console.error('Error fetching scenarios:', error);
    }
  },

  createScenario: async (scenario) => {
    try {
      const response = await fetch('/api/forecasts/scenarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(scenario),
      });

      if (!response.ok) throw new Error('Failed to create scenario');
      await get().fetchScenarios(scenario.forecastId);
    } catch (error) {
      console.error('Error creating scenario:', error);
    }
  },

  deleteScenario: async (id) => {
    try {
      const response = await fetch(`/api/forecasts/scenarios?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete scenario');
      await get().fetchScenarios(get().scenarios[0]?.forecastId || '');
    } catch (error) {
      console.error('Error deleting scenario:', error);
    }
  },
}));


