import { create } from 'zustand';
import { SearchResult, SearchFilters } from '@/lib/search-service';

interface SearchState {
  query: string;
  results: SearchResult[];
  suggestions: string[];
  filters: SearchFilters;
  loading: boolean;
  error: string | null;
  isOpen: boolean;
  recentSearches: string[];

  // Actions
  setQuery: (query: string) => void;
  setFilters: (filters: SearchFilters) => void;
  search: (query: string, filters?: SearchFilters) => Promise<void>;
  getSuggestions: (query: string) => Promise<void>;
  clearResults: () => void;
  setIsOpen: (isOpen: boolean) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

const MAX_RECENT_SEARCHES = 10;

export const useSearchStore = create<SearchState>((set, get) => ({
  query: '',
  results: [],
  suggestions: [],
  filters: {},
  loading: false,
  error: null,
  isOpen: false,
  recentSearches: typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('recentSearches') || '[]')
    : [],

  setQuery: (query) => {
    set({ query });
    if (query.length >= 2) {
      get().getSuggestions(query);
    } else {
      set({ suggestions: [] });
    }
  },

  setFilters: (filters) => {
    set({ filters });
  },

  search: async (query, filters) => {
    set({ loading: true, error: null, query });
    try {
      const activeFilters = filters || get().filters;
      const params = new URLSearchParams();
      params.set('q', query);
      
      if (activeFilters.types?.length) params.set('types', activeFilters.types.join(','));
      if (activeFilters.dateRange?.start) params.set('startDate', activeFilters.dateRange.start);
      if (activeFilters.dateRange?.end) params.set('endDate', activeFilters.dateRange.end);
      if (activeFilters.amountRange?.min) params.set('minAmount', activeFilters.amountRange.min.toString());
      if (activeFilters.amountRange?.max) params.set('maxAmount', activeFilters.amountRange.max.toString());
      if (activeFilters.categories?.length) params.set('categories', activeFilters.categories.join(','));

      const response = await fetch(`/api/search?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to search');
      const data = await response.json();
      
      set({ results: data, loading: false });
      
      if (query.trim()) {
        get().addRecentSearch(query);
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  getSuggestions: async (query) => {
    try {
      const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(query)}&limit=5`);
      if (!response.ok) return;
      const data = await response.json();
      set({ suggestions: data });
    } catch (error) {
      // Silently fail for suggestions
    }
  },

  clearResults: () => {
    set({ results: [], query: '', suggestions: [] });
  },

  setIsOpen: (isOpen) => {
    set({ isOpen });
  },

  addRecentSearch: (query) => {
    const recent = get().recentSearches.filter((q) => q !== query);
    recent.unshift(query);
    const updated = recent.slice(0, MAX_RECENT_SEARCHES);
    set({ recentSearches: updated });
    if (typeof window !== 'undefined') {
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
  },

  clearRecentSearches: () => {
    set({ recentSearches: [] });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('recentSearches');
    }
  },
}));


