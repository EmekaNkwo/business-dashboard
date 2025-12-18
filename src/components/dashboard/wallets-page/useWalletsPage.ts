import { useState, useMemo, useCallback, useEffect } from 'react';
import { Wallet, WalletType, WalletStatus } from './walletsData';
import { useWalletStore } from '@/store/walletStore';

export const useWalletsPage = () => {
  const { wallets, fetchWallets, addWallet, loading } = useWalletStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<WalletType[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<WalletStatus[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [addWalletOpen, setAddWalletOpen] = useState(false);

  // Fetch wallets on mount
  useEffect(() => {
    fetchWallets();
  }, [fetchWallets]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleTypeToggle = useCallback((type: WalletType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const handleStatusToggle = useCallback((status: WalletStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedTypes([]);
    setSelectedStatuses([]);
  }, []);

  const handleWalletClick = useCallback((wallet: Wallet) => {
    console.log('Wallet clicked:', wallet);
    // Handle wallet click (show details, navigate, etc.)
  }, []);

  const handleAddWallet = useCallback(() => {
    setAddWalletOpen(true);
  }, []);

  const handleWalletAdded = useCallback(async (walletData: any) => {
    try {
      await addWallet(walletData);
      setAddWalletOpen(false);
    } catch (error) {
      console.error('Error adding wallet:', error);
    }
  }, [addWallet]);

  const toggleFilters = useCallback(() => {
    setShowFilters((prev) => !prev);
  }, []);

  const filteredWallets = useMemo(() => {
    return wallets.filter((wallet) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        wallet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wallet.bankName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        wallet.type.toLowerCase().includes(searchQuery.toLowerCase());

      // Type filter
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(wallet.type);

      // Status filter
      const matchesStatus =
        selectedStatuses.length === 0 || selectedStatuses.includes(wallet.status);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [wallets, searchQuery, selectedTypes, selectedStatuses]);

  const totalBalance = useMemo(() => {
    return wallets
      .filter((w) => w.type !== 'credit' && w.currency === 'USD')
      .reduce((sum, wallet) => {
        const balance = parseFloat(wallet.balance.replace(/,/g, ''));
        return sum + balance;
      }, 0);
  }, [wallets]);

  const activeWalletsCount = useMemo(() => {
    return wallets.filter((w) => w.status === 'active').length;
  }, [wallets]);

  return {
    searchQuery,
    selectedTypes,
    selectedStatuses,
    showFilters,
    filteredWallets,
    totalBalance,
    activeWalletsCount,
    totalWalletsCount: wallets.length,
    addWalletOpen,
    loading,
    handleSearch,
    handleTypeToggle,
    handleStatusToggle,
    handleClearFilters,
    handleWalletClick,
    handleAddWallet,
    handleWalletAdded,
    setAddWalletOpen,
    toggleFilters,
  };
};

