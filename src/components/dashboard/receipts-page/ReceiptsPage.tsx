'use client';

import { Header } from '../Header';
import { ReceiptsHeader } from './ReceiptsHeader';
import { ReceiptsList } from './ReceiptsList';
import { UploadReceiptModal } from './UploadReceiptModal';
import { ViewReceiptModal } from './ViewReceiptModal';
import { useReceiptsPage } from './useReceiptsPage';
import { bg } from '@/lib/theme';

export const ReceiptsPage = () => {
  const {
    receipts,
    allReceipts,
    loading,
    error,
    searchQuery,
    selectedCategory,
    selectedReceipt,
    showUploadModal,
    showViewModal,
    categories,
    handleSearch,
    handleCategoryFilter,
    handleUpload,
    handleView,
    handleEdit,
    handleDelete,
    setShowUploadModal,
    setShowViewModal,
  } = useReceiptsPage();

  return (
    <div className={bg.page}>
      <Header
        title="Receipts"
        subtitle="Manage and organize your receipts"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <ReceiptsHeader
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onUploadClick={() => setShowUploadModal(true)}
          totalCount={allReceipts.length}
          filteredCount={receipts.length}
        />

        {categories.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryFilter(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === null
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryFilter(category)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">Loading receipts...</p>
          </div>
        ) : (
          <ReceiptsList
            receipts={receipts}
            onView={handleView}
            onEdit={(receipt) => {
              // For now, just open the view modal
              // In a real app, you'd have an edit modal
              handleView(receipt);
            }}
            onDelete={handleDelete}
          />
        )}

        <UploadReceiptModal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          onUpload={handleUpload}
        />

        <ViewReceiptModal
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          receipt={selectedReceipt}
        />
      </main>
    </div>
  );
};


