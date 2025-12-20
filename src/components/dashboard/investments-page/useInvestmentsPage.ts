import { useState, useEffect, useCallback } from 'react';
import { useInvestmentsStore } from '@/store/investmentsStore';
import { Investment } from '@/lib/investments-service';

export const useInvestmentsPage = () => {
  const {
    investments,
    portfolioSummary,
    assetAllocation,
    snapshots,
    loading,
    error,
    selectedInvestment,
    fetchInvestments,
    fetchPortfolioSummary,
    fetchAssetAllocation,
    fetchSnapshots,
    createInvestment,
    updateInvestment,
    deleteInvestment,
    createSnapshot,
    setSelectedInvestment,
  } = useInvestmentsStore();

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchInvestments();
    fetchPortfolioSummary();
    fetchAssetAllocation();
    fetchSnapshots(30); // Last 30 days
  }, [fetchInvestments, fetchPortfolioSummary, fetchAssetAllocation, fetchSnapshots]);

  const handleTypeFilter = useCallback((type: string | null) => {
    setSelectedType(type);
    fetchInvestments(selectedWallet || undefined, type || undefined);
  }, [selectedWallet, fetchInvestments]);

  const handleWalletFilter = useCallback((walletId: string | null) => {
    setSelectedWallet(walletId);
    fetchInvestments(walletId || undefined, selectedType || undefined);
  }, [selectedType, fetchInvestments]);

  const handleAdd = useCallback(async (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt' | 'totalValue' | 'totalCost' | 'gainLoss' | 'gainLossPercent'>) => {
    await createInvestment(investment);
    setShowAddModal(false);
  }, [createInvestment]);

  const handleEdit = useCallback(async (id: string, updates: Partial<Investment>) => {
    await updateInvestment(id, updates);
    setShowEditModal(false);
    setSelectedInvestment(null);
  }, [updateInvestment, setSelectedInvestment]);

  const handleDelete = useCallback(async (id: string) => {
    if (confirm('Are you sure you want to delete this investment?')) {
      await deleteInvestment(id);
    }
  }, [deleteInvestment]);

  const handleView = useCallback((investment: Investment) => {
    setSelectedInvestment(investment);
    setShowEditModal(true);
  }, [setSelectedInvestment]);

  const filteredInvestments = investments.filter((inv) => {
    if (selectedType && inv.type !== selectedType) return false;
    if (selectedWallet && inv.walletId !== selectedWallet) return false;
    return true;
  });

  return {
    // State
    investments: filteredInvestments,
    portfolioSummary,
    assetAllocation,
    snapshots,
    loading,
    error,
    selectedInvestment,
    selectedType,
    selectedWallet,
    showAddModal,
    showEditModal,

    // Handlers
    handleTypeFilter,
    handleWalletFilter,
    handleAdd,
    handleEdit,
    handleDelete,
    handleView,
    setShowAddModal,
    setShowEditModal,
    createSnapshot,
  };
};


