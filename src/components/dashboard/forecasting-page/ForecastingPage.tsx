'use client';

import { useState } from 'react';
import { Header } from '../Header';
import { ForecastsList } from './ForecastsList';
import { CreateForecastModal } from './CreateForecastModal';
import { useForecastingPage } from './useForecastingPage';
import { Button } from '@/components/ui/Button';
import { Plus, TrendingUp } from 'lucide-react';
import { bg, text, cn } from '@/lib/theme';

export const ForecastingPage = () => {
  const {
    forecasts,
    loading,
    deleteForecast,
  } = useForecastingPage();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createType, setCreateType] = useState<'income' | 'expense' | undefined>();

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this forecast?')) {
      await deleteForecast(id);
    }
  };

  return (
    <div className={bg.page}>
      <Header
        title="Financial Forecasting"
        subtitle="Project your future income, expenses, and cash flow"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={cn('text-3xl font-bold', text.primary)}>Forecasts</h1>
            <p className={cn('text-sm mt-1', text.secondary)}>
              Create and manage financial forecasts based on historical data and growth projections
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={<TrendingUp className="w-4 h-4" />}
              onClick={() => {
                setCreateType('income');
                setShowCreateModal(true);
              }}
            >
              Income Forecast
            </Button>
            <Button
              variant="outline"
              icon={<TrendingUp className="w-4 h-4" />}
              onClick={() => {
                setCreateType('expense');
                setShowCreateModal(true);
              }}
            >
              Expense Forecast
            </Button>
            <Button
              variant="primary"
              icon={<Plus className="w-4 h-4" />}
              onClick={() => {
                setCreateType(undefined);
                setShowCreateModal(true);
              }}
            >
              New Forecast
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className={cn('text-gray-500 dark:text-gray-400')}>Loading forecasts...</p>
          </div>
        ) : (
          <ForecastsList
            forecasts={forecasts}
            onDelete={handleDelete}
          />
        )}

        <CreateForecastModal
          isOpen={showCreateModal}
          onClose={() => {
            setShowCreateModal(false);
            setCreateType(undefined);
          }}
          type={createType}
        />
      </main>
    </div>
  );
};


