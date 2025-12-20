'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useNotificationsStore } from '@/store/notificationsStore';
import { NotificationPreferences as PreferencesType } from '@/lib/notifications-service';
import { text, cn } from '@/lib/theme';
import { X } from 'lucide-react';

interface NotificationPreferencesProps {
  onClose?: () => void;
}

export const NotificationPreferences: React.FC<NotificationPreferencesProps> = ({
  onClose,
}) => {
  const { preferences, fetchPreferences, updatePreferences, loading } = useNotificationsStore();
  const [localPreferences, setLocalPreferences] = useState<Partial<PreferencesType>>({});

  useEffect(() => {
    fetchPreferences();
  }, [fetchPreferences]);

  useEffect(() => {
    if (preferences) {
      setLocalPreferences(preferences);
    }
  }, [preferences]);

  const handleToggle = (key: keyof PreferencesType) => {
    const newValue = !localPreferences[key];
    setLocalPreferences({ ...localPreferences, [key]: newValue });
  };

  const handleSave = async () => {
    if (preferences) {
      await updatePreferences(preferences.userId, localPreferences);
      onClose?.();
    }
  };

  if (loading || !preferences) {
    return (
      <Card className="p-6">
        <p className={cn('text-sm', text.secondary)}>Loading preferences...</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className={cn('text-lg font-semibold', text.primary)}>Notification Preferences</h3>
          <p className={cn('text-sm mt-1', text.secondary)}>
            Control how and when you receive notifications
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={cn('p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div>
          <h4 className={cn('text-sm font-semibold mb-3', text.primary)}>General</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Email Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Receive notifications via email</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.emailEnabled ?? preferences.emailEnabled}
                onChange={() => handleToggle('emailEnabled')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Push Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Receive browser push notifications</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.pushEnabled ?? preferences.pushEnabled}
                onChange={() => handleToggle('pushEnabled')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
          </div>
        </div>

        {/* Category Settings */}
        <div>
          <h4 className={cn('text-sm font-semibold mb-3', text.primary)}>Notification Types</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Transaction Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Get notified about transactions</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.transactionNotifications ?? preferences.transactionNotifications}
                onChange={() => handleToggle('transactionNotifications')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Wallet Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Get notified about wallet activities</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.walletNotifications ?? preferences.walletNotifications}
                onChange={() => handleToggle('walletNotifications')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Investment Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Get notified about investment updates</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.investmentNotifications ?? preferences.investmentNotifications}
                onChange={() => handleToggle('investmentNotifications')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Reminder Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Get notified about reminders</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.reminderNotifications ?? preferences.reminderNotifications}
                onChange={() => handleToggle('reminderNotifications')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className={cn('text-sm font-medium', text.primary)}>Marketing Notifications</span>
                <p className={cn('text-xs', text.tertiary)}>Receive promotional updates</p>
              </div>
              <input
                type="checkbox"
                checked={localPreferences.marketingNotifications ?? preferences.marketingNotifications}
                onChange={() => handleToggle('marketingNotifications')}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          {onClose && (
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button variant="primary" onClick={handleSave}>
            Save Preferences
          </Button>
        </div>
      </div>
    </Card>
  );
};


