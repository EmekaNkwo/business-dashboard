import { useState, useEffect, useCallback } from 'react';
import { useReceiptsStore } from '@/store/receiptsStore';
import { Receipt } from '@/lib/receipts-service';

export const useReceiptsPage = () => {
  const {
    receipts,
    loading,
    error,
    selectedReceipt,
    fetchReceipts,
    uploadReceipt,
    updateReceipt,
    deleteReceipt,
    setSelectedReceipt,
  } = useReceiptsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  useEffect(() => {
    fetchReceipts();
  }, [fetchReceipts]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleCategoryFilter = useCallback((category: string | null) => {
    setSelectedCategory(category);
  }, []);

  const handleUpload = useCallback(async (file: File, metadata?: Partial<Receipt>) => {
    try {
      await uploadReceipt(file, metadata);
      setShowUploadModal(false);
    } catch (error) {
      console.error('Error uploading receipt:', error);
    }
  }, [uploadReceipt]);

  const handleView = useCallback((receipt: Receipt) => {
    setSelectedReceipt(receipt);
    setShowViewModal(true);
  }, [setSelectedReceipt]);

  const handleEdit = useCallback(async (id: string, updates: Partial<Receipt>) => {
    await updateReceipt(id, updates);
  }, [updateReceipt]);

  const handleDelete = useCallback(async (id: string) => {
    if (confirm('Are you sure you want to delete this receipt?')) {
      await deleteReceipt(id);
    }
  }, [deleteReceipt]);

  const filteredReceipts = receipts.filter((receipt) => {
    const matchesSearch =
      !searchQuery ||
      receipt.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      receipt.merchant?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      receipt.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = !selectedCategory || receipt.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(
    new Set(receipts.map((r) => r.category).filter(Boolean) as string[])
  ).sort();

  return {
    // State
    receipts: filteredReceipts,
    allReceipts: receipts,
    loading,
    error,
    searchQuery,
    selectedCategory,
    selectedReceipt,
    showUploadModal,
    showViewModal,
    categories,

    // Handlers
    handleSearch,
    handleCategoryFilter,
    handleUpload,
    handleView,
    handleEdit,
    handleDelete,
    setShowUploadModal,
    setShowViewModal,
  };
};


