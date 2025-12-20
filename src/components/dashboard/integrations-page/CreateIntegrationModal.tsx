'use client';

import { useState, useEffect } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Button } from '@/components/ui/Button';
import { useIntegrationsStore } from '@/store/integrationsStore';
import { Integration } from '@/lib/integrations-service';
import { text, cn } from '@/lib/theme';

interface CreateIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: Integration['type'];
}

export const CreateIntegrationModal: React.FC<CreateIntegrationModalProps> = ({
  isOpen,
  onClose,
  type: initialType,
}) => {
  const {
    createIntegration,
    fetchAvailableProviders,
    availableProviders,
    loading,
  } = useIntegrationsStore();

  const [selectedProvider, setSelectedProvider] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState<Integration['type']>(initialType || 'banking');
  const [syncFrequency, setSyncFrequency] = useState<Integration['syncFrequency']>('manual');
  const [apiKey, setApiKey] = useState('');
  const [apiSecret, setApiSecret] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchAvailableProviders(type);
    }
  }, [isOpen, type, fetchAvailableProviders]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const provider = availableProviders.find((p) => p.name === selectedProvider);
    if (!provider) {
      alert('Please select a provider');
      return;
    }

    await createIntegration({
      userId: 'default',
      name: name || provider.name,
      type: provider.type,
      provider: provider.name,
      status: 'pending',
      config: {
        apiKey: apiKey || undefined,
        apiSecret: apiSecret || undefined,
      },
      credentials: apiKey && apiSecret ? { apiKey, apiSecret } : undefined,
      syncFrequency,
    });

    onClose();
    // Reset form
    setSelectedProvider('');
    setName('');
    setApiKey('');
    setApiSecret('');
  };

  const filteredProviders = availableProviders.filter((p) => p.type === type);

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Integration"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Integration Type
          </label>
          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value as Integration['type']);
              setSelectedProvider('');
            }}
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          >
            <option value="banking">Banking</option>
            <option value="accounting">Accounting</option>
            <option value="payment">Payment</option>
            <option value="storage">Storage</option>
            <option value="email">Email</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Provider
          </label>
          <select
            value={selectedProvider}
            onChange={(e) => {
              setSelectedProvider(e.target.value);
              const provider = availableProviders.find((p) => p.name === e.target.value);
              if (provider && !name) {
                setName(provider.name);
              }
            }}
            required
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          >
            <option value="">Select a provider</option>
            {filteredProviders.map((provider) => (
              <option key={provider.name} value={provider.name}>
                {provider.icon} {provider.name} - {provider.description}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Integration Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter integration name"
            required
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            API Key (Optional)
          </label>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter API key"
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            API Secret (Optional)
          </label>
          <input
            type="password"
            value={apiSecret}
            onChange={(e) => setApiSecret(e.target.value)}
            placeholder="Enter API secret"
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Sync Frequency
          </label>
          <select
            value={syncFrequency}
            onChange={(e) => setSyncFrequency(e.target.value as Integration['syncFrequency'])}
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          >
            <option value="manual">Manual</option>
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button variant="outline" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Integration'}
          </Button>
        </div>
      </form>
    </BaseModal>
  );
};


