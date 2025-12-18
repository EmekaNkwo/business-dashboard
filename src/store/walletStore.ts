import { create } from 'zustand';
import { Wallet, WalletType, WalletStatus } from '@/components/dashboard/wallets-page/walletsData';

interface WalletState {
  wallets: Wallet[];
  loading: boolean;
  error: string | null;
  fetchWallets: () => Promise<void>;
  addWallet: (wallet: Omit<Wallet, 'id'>) => Promise<void>;
  updateWallet: (id: string, updates: Partial<Wallet>) => Promise<void>;
  deleteWallet: (id: string) => Promise<void>;
  getWalletById: (id: string) => Wallet | undefined;
  getWalletsByType: (type: WalletType) => Wallet[];
  getWalletsByStatus: (status: WalletStatus) => Wallet[];
}

export const useWalletStore = create<WalletState>((set, get) => ({
  wallets: [],
  loading: false,
  error: null,

  fetchWallets: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/wallets');
      if (!response.ok) throw new Error('Failed to fetch wallets');
      const wallets = await response.json();
      set({ wallets, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  addWallet: async (walletData) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/wallets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(walletData),
      });
      if (!response.ok) throw new Error('Failed to add wallet');
      const newWallet = await response.json();
      set((state) => ({ wallets: [newWallet, ...state.wallets], loading: false }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
      throw error;
    }
  },

  updateWallet: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/wallets', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });
      if (!response.ok) throw new Error('Failed to update wallet');
      const updatedWallet = await response.json();
      set((state) => ({
        wallets: state.wallets.map((w) => (w.id === id ? updatedWallet : w)),
        loading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
      throw error;
    }
  },

  deleteWallet: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/wallets?id=${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete wallet');
      set((state) => ({
        wallets: state.wallets.filter((w) => w.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
      throw error;
    }
  },

  getWalletById: (id) => {
    return get().wallets.find((w) => w.id === id);
  },

  getWalletsByType: (type) => {
    return get().wallets.filter((w) => w.type === type);
  },

  getWalletsByStatus: (status) => {
    return get().wallets.filter((w) => w.status === status);
  },
}));

