'use client';

import { Integration } from '@/lib/integrations-service';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RefreshCw, Trash2, CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';
import { text, cn, bg } from '@/lib/theme';
// Helper function to format time ago
const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hour${Math.floor(diffInSeconds / 3600) !== 1 ? 's' : ''} ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} day${Math.floor(diffInSeconds / 86400) !== 1 ? 's' : ''} ago`;
  return date.toLocaleDateString();
};

interface IntegrationsListProps {
  integrations: Integration[];
  onSync?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const getStatusIcon = (status: Integration['status']) => {
  switch (status) {
    case 'active':
      return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
    case 'error':
      return <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
    case 'pending':
      return <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
    default:
      return <AlertCircle className="w-5 h-5 text-gray-600 dark:text-gray-400" />;
  }
};

const getStatusColor = (status: Integration['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
    case 'error':
      return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
    case 'pending':
      return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
  }
};

const getTypeIcon = (type: Integration['type']) => {
  const icons: Record<Integration['type'], string> = {
    banking: '🏦',
    accounting: '📊',
    payment: '💳',
    storage: '☁️',
    email: '📧',
    other: '🔗',
  };
  return icons[type] || '🔗';
};

export const IntegrationsList: React.FC<IntegrationsListProps> = ({
  integrations,
  onSync,
  onDelete,
}) => {
  if (integrations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={cn('text-sm', text.secondary)}>No integrations configured</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {integrations.map((integration) => (
        <Card key={integration.id} className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getTypeIcon(integration.type)}</span>
              <div>
                <h3 className={cn('text-lg font-semibold', text.primary)}>
                  {integration.name}
                </h3>
                <p className={cn('text-xs', text.tertiary)}>{integration.provider}</p>
              </div>
            </div>
            {getStatusIcon(integration.status)}
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between">
              <span className={cn('text-xs', text.tertiary)}>Status</span>
              <span className={cn('text-xs px-2 py-0.5 rounded', getStatusColor(integration.status))}>
                {integration.status}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={cn('text-xs', text.tertiary)}>Sync Frequency</span>
              <span className={cn('text-xs', text.secondary)}>{integration.syncFrequency}</span>
            </div>
            {integration.lastSync && (
              <div className="flex items-center justify-between">
                <span className={cn('text-xs', text.tertiary)}>Last Sync</span>
                <span className={cn('text-xs', text.secondary)}>
                  {formatTimeAgo(integration.lastSync)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onSync && (
              <Button
                variant="outline"
                icon={<RefreshCw className="w-4 h-4" />}
                onClick={() => onSync(integration.id)}
                className="flex-1"
              >
                Sync
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                icon={<Trash2 className="w-4 h-4" />}
                onClick={() => onDelete(integration.id)}
              />
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

