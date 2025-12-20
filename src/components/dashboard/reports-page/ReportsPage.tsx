'use client';

import { useState } from 'react';
import { Header } from '../Header';
import { ReportsHeader } from './ReportsHeader';
import { ReportTypeSelector } from './ReportTypeSelector';
import { ReportFilters } from './ReportFilters';
import { IncomeExpenseReportView } from './reports/IncomeExpenseReport';
import { CategoryBreakdownReportView } from './reports/CategoryBreakdownReport';
import { CashFlowReportView } from './reports/CashFlowReport';
import { ProfitLossReportView } from './reports/ProfitLossReport';
import { useReportsPage } from './useReportsPage';
import { useReportsStore } from '@/store/reportsStore';
import { bg, text, cn } from '@/lib/theme';
import { Button } from '@/components/ui/Button';
import { Play } from 'lucide-react';

export const ReportsPage = () => {
  const {
    selectedReportType,
    dateRange,
    selectedWallets,
    selectedCategories,
    selectedTypes,
    selectedStatuses,
    loading,
    error,
    wallets,
    availableCategories,
    handleDateRangeChange,
    handleWalletToggle,
    handleCategoryToggle,
    handleTypeToggle,
    handleStatusToggle,
    handleReportTypeChange,
    handleGenerateReport,
    handleClearFilters,
  } = useReportsPage();

  const {
    incomeExpenseReport,
    categoryBreakdown,
    cashFlowReport,
    profitLossReport,
  } = useReportsStore();

  const [showFilters, setShowFilters] = useState(false);

  const hasReportData =
    incomeExpenseReport ||
    categoryBreakdown ||
    cashFlowReport ||
    profitLossReport;

  return (
    <div className={bg.page}>
      <Header
        title="Reports"
        subtitle="Generate and analyze your financial reports"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <ReportsHeader
          onFilterClick={() => setShowFilters(!showFilters)}
          showFilters={showFilters}
        />

        <ReportTypeSelector
          selectedType={selectedReportType}
          onSelect={handleReportTypeChange}
        />

        {showFilters && (
          <ReportFilters
            dateRange={dateRange}
            wallets={wallets}
            categories={availableCategories}
            selectedWallets={selectedWallets}
            selectedCategories={selectedCategories}
            selectedTypes={selectedTypes}
            selectedStatuses={selectedStatuses}
            onDateRangeChange={handleDateRangeChange}
            onWalletToggle={handleWalletToggle}
            onCategoryToggle={handleCategoryToggle}
            onTypeToggle={handleTypeToggle}
            onStatusToggle={handleStatusToggle}
            onClear={handleClearFilters}
            onApply={handleGenerateReport}
          />
        )}

        {!showFilters && selectedReportType && (
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className={cn('text-sm', text.secondary)}>
                {selectedReportType === 'income_expense' && 'Income vs Expenses Report'}
                {selectedReportType === 'category_breakdown' && 'Category Breakdown Report'}
                {selectedReportType === 'cash_flow' && 'Cash Flow Report'}
                {selectedReportType === 'profit_loss' && 'Profit & Loss Report'}
              </p>
            </div>
            <Button
              variant="primary"
              icon={<Play className="w-4 h-4" />}
              onClick={handleGenerateReport}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate Report'}
            </Button>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className={cn('text-sm text-red-600 dark:text-red-400')}>{error}</p>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <p className={cn('text-lg', text.secondary)}>Generating report...</p>
          </div>
        )}

        {!loading && hasReportData && (
          <div>
            {incomeExpenseReport && (
              <IncomeExpenseReportView report={incomeExpenseReport} />
            )}
            {categoryBreakdown && (
              <CategoryBreakdownReportView report={categoryBreakdown} />
            )}
            {cashFlowReport && (
              <CashFlowReportView report={cashFlowReport} />
            )}
            {profitLossReport && (
              <ProfitLossReportView report={profitLossReport} />
            )}
          </div>
        )}

        {!loading && !hasReportData && selectedReportType && (
          <div className="text-center py-12">
            <p className={cn('text-lg', text.secondary)}>
              Select a report type and click "Generate Report" to view your data
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

