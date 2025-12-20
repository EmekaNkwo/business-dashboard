import { create } from 'zustand';
import { Receipt } from '@/lib/receipts-service';

interface ReceiptsState {
  receipts: Receipt[];
  loading: boolean;
  error: string | null;
  selectedReceipt: Receipt | null;

  // Actions
  fetchReceipts: (transactionId?: string) => Promise<void>;
  uploadReceipt: (file: File, metadata?: Partial<Receipt>) => Promise<Receipt>;
  updateReceipt: (id: string, updates: Partial<Receipt>) => Promise<void>;
  deleteReceipt: (id: string) => Promise<void>;
  setSelectedReceipt: (receipt: Receipt | null) => void;
}

export const useReceiptsStore = create<ReceiptsState>((set, get) => ({
  receipts: [],
  loading: false,
  error: null,
  selectedReceipt: null,

  fetchReceipts: async (transactionId) => {
    set({ loading: true, error: null });
    try {
      const url = transactionId
        ? `/api/receipts?transactionId=${transactionId}`
        : '/api/receipts';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch receipts');
      const data = await response.json();
      set({ receipts: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  uploadReceipt: async (file, metadata = {}) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (metadata.transactionId) formData.append('transactionId', metadata.transactionId);
      if (metadata.description) formData.append('description', metadata.description);
      if (metadata.amount) formData.append('amount', metadata.amount);
      if (metadata.merchant) formData.append('merchant', metadata.merchant);
      if (metadata.category) formData.append('category', metadata.category);
      if (metadata.tags) formData.append('tags', JSON.stringify(metadata.tags));

      const response = await fetch('/api/receipts', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to upload receipt');
      const receipt = await response.json();
      
      await get().fetchReceipts();
      set({ loading: false });
      return receipt;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
      throw error;
    }
  },

  updateReceipt: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/receipts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });

      if (!response.ok) throw new Error('Failed to update receipt');
      await get().fetchReceipts();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  deleteReceipt: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/receipts?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete receipt');
      await get().fetchReceipts();
      set({ loading: false, selectedReceipt: null });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  setSelectedReceipt: (receipt) => {
    set({ selectedReceipt: receipt });
  },
}));


