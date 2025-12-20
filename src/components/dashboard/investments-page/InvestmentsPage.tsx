'use client';

import { Header } from '../Header';
import { InvestmentsHeader } from './InvestmentsHeader';
import { PortfolioSummary } from './PortfolioSummary';
import { AssetAllocation } from './AssetAllocation';
import { InvestmentsList } from './InvestmentsList';
import { AddInvestmentModal } from './AddInvestmentModal';
import { useInvestmentsPage } from './useInvestmentsPage';
import { bg, text, cn } from '@/lib/theme';

export const InvestmentsPage = () => {
  const {
    investments,
    portfolioSummary,
    assetAllocation,
    loading,
    error,
    selectedType,
    showAddModal,
    handleAdd,
    handleEdit,
    handleDelete,
    handleView,
    setShowAddModal,
    createSnapshot,
  } = useInvestmentsPage();

  return (
    <div className={bg.page}>
      <Header
        title="Investments"
        subtitle="Manage your investment portfolio"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <InvestmentsHeader
          onAddClick={() => setShowAddModal(true)}
          totalCount={investments.length}
        />

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className={cn('text-sm text-red-600 dark:text-red-400')}>{error}</p>
          </div>
        )}

        <PortfolioSummary summary={portfolioSummary} />

        {assetAllocation.length > 0 && <AssetAllocation allocation={assetAllocation} />}

        {loading ? (
          <div className="text-center py-12">
            <p className={cn('text-gray-500 dark:text-gray-400')}>Loading investments...</p>
          </div>
        ) : (
          <InvestmentsList
            investments={investments}
            onView={handleView}
            onEdit={(investment) => {
              // For now, just open the add modal with the investment data
              // In a real app, you'd have an edit modal
              setShowAddModal(true);
            }}
            onDelete={handleDelete}
          />
        )}

        <AddInvestmentModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      </main>
    </div>
  );
};


