import { useState, useEffect, useCallback } from 'react';
import { useReportsStore } from '@/store/reportsStore';
import { useWalletStore } from '@/store/walletStore';
import { ReportFilters } from '@/lib/reports-service';

export const useReportsPage = () => {
  const {
    selectedReportType,
    filters,
    loading,
    error,
    setFilters,
    setSelectedReportType,
    fetchIncomeExpenseReport,
    fetchCategoryBreakdown,
    fetchCashFlowReport,
    fetchProfitLossReport,
    fetchSavedReports,
    clearReports,
  } = useReportsStore();

  const { wallets } = useWalletStore();

  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });

  const [selectedWallets, setSelectedWallets] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<('income' | 'expense')[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  useEffect(() => {
    fetchSavedReports();
  }, [fetchSavedReports]);

  const handleDateRangeChange = useCallback((start: string, end: string) => {
    setDateRange({ start, end });
    const newFilters: ReportFilters = {
      ...filters,
      startDate: start,
      endDate: end,
    };
    setFilters(newFilters);
  }, [filters, setFilters]);

  const handleWalletToggle = useCallback((walletId: string) => {
    setSelectedWallets((prev) => {
      const newWallets = prev.includes(walletId)
        ? prev.filter((id) => id !== walletId)
        : [...prev, walletId];
      
      setFilters({
        ...filters,
        walletIds: newWallets.length > 0 ? newWallets : undefined,
      });
      
      return newWallets;
    });
  }, [filters, setFilters]);

  const handleCategoryToggle = useCallback((category: string) => {
    setSelectedCategories((prev) => {
      const newCategories = prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category];
      
      setFilters({
        ...filters,
        categories: newCategories.length > 0 ? newCategories : undefined,
      });
      
      return newCategories;
    });
  }, [filters, setFilters]);

  const handleTypeToggle = useCallback((type: 'income' | 'expense') => {
    setSelectedTypes((prev) => {
      const newTypes = prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type];
      
      setFilters({
        ...filters,
        types: newTypes.length > 0 ? newTypes : undefined,
      });
      
      return newTypes;
    });
  }, [filters, setFilters]);

  const handleStatusToggle = useCallback((status: string) => {
    setSelectedStatuses((prev) => {
      const newStatuses = prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status];
      
      setFilters({
        ...filters,
        statuses: newStatuses.length > 0 ? newStatuses : undefined,
      });
      
      return newStatuses;
    });
  }, [filters, setFilters]);

  const handleReportTypeChange = useCallback((type: string) => {
    setSelectedReportType(type);
    clearReports();
  }, [setSelectedReportType, clearReports]);

  const handleGenerateReport = useCallback(async () => {
    if (!selectedReportType) return;

    const activeFilters: ReportFilters = {
      ...filters,
      startDate: dateRange.start,
      endDate: dateRange.end,
    };

    switch (selectedReportType) {
      case 'income_expense':
        await fetchIncomeExpenseReport(activeFilters);
        break;
      case 'category_breakdown':
        await fetchCategoryBreakdown(activeFilters);
        break;
      case 'cash_flow':
        await fetchCashFlowReport(dateRange.start, dateRange.end);
        break;
      case 'profit_loss':
        await fetchProfitLossReport(dateRange.start, dateRange.end);
        break;
    }
  }, [
    selectedReportType,
    filters,
    dateRange,
    fetchIncomeExpenseReport,
    fetchCategoryBreakdown,
    fetchCashFlowReport,
    fetchProfitLossReport,
  ]);

  const handleClearFilters = useCallback(() => {
    setSelectedWallets([]);
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedStatuses([]);
    setFilters({});
  }, [setFilters]);

  // Get unique categories from transactions
  const getAvailableCategories = useCallback(() => {
    // This would ideally come from transactions, but for now return common ones
    return ['Payment', 'Transfer', 'Investment', 'Expense', 'Income', 'Subscription', 'Shopping', 'Food', 'Transport'];
  }, []);

  return {
    // State
    selectedReportType,
    dateRange,
    selectedWallets,
    selectedCategories,
    selectedTypes,
    selectedStatuses,
    loading,
    error,
    wallets,
    availableCategories: getAvailableCategories(),

    // Handlers
    handleDateRangeChange,
    handleWalletToggle,
    handleCategoryToggle,
    handleTypeToggle,
    handleStatusToggle,
    handleReportTypeChange,
    handleGenerateReport,
    handleClearFilters,
  };
};


