'use client';

import { useState, useEffect } from 'react';
import { Header } from '../Header';
import { IntegrationsList } from './IntegrationsList';
import { CreateIntegrationModal } from './CreateIntegrationModal';
import { useIntegrationsStore } from '@/store/integrationsStore';
import { Button } from '@/components/ui/Button';
import { Plus, RefreshCw } from 'lucide-react';
import { bg, text, cn } from '@/lib/theme';

export const IntegrationsPage = () => {
  const {
    integrations,
    loading,
    syncIntegration,
    deleteIntegration,
    fetchIntegrations,
  } = useIntegrationsStore();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  useEffect(() => {
    fetchIntegrations();
  }, [fetchIntegrations]);

  const handleSync = async (id: string) => {
    setSyncingId(id);
    await syncIntegration(id);
    setSyncingId(null);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this integration?')) {
      await deleteIntegration(id);
    }
  };

  return (
    <div className={bg.page}>
      <Header
        title="Integrations"
        subtitle="Connect external services to automate your financial management"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={cn('text-3xl font-bold', text.primary)}>Integrations</h1>
            <p className={cn('text-sm mt-1', text.secondary)}>
              Connect with banking, accounting, payment, and storage services
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setShowCreateModal(true)}
          >
            Add Integration
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className={cn('text-gray-500 dark:text-gray-400')}>Loading integrations...</p>
          </div>
        ) : (
          <IntegrationsList
            integrations={integrations}
            onSync={handleSync}
            onDelete={handleDelete}
          />
        )}

        <CreateIntegrationModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
        />
      </main>
    </div>
  );
};


