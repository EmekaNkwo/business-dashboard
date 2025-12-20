'use client';

import { useState, useEffect } from 'react';
import { Header } from '../Header';
import { NotificationsList } from './NotificationsList';
import { NotificationPreferences } from './NotificationPreferences';
import { useNotificationsStore } from '@/store/notificationsStore';
import { Button } from '@/components/ui/Button';
import { Check, Trash2, Filter } from 'lucide-react';
import { bg, text, cn } from '@/lib/theme';

export const NotificationsPage = () => {
  const {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAllAsRead,
    deleteReadNotifications,
    fetchUnreadCount,
  } = useNotificationsStore();

  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    fetchNotifications(showUnreadOnly);
    fetchUnreadCount();
    
    // Poll for new notifications every 30 seconds
    const interval = setInterval(() => {
      fetchUnreadCount();
      if (!showUnreadOnly) {
        fetchNotifications(false);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchNotifications, fetchUnreadCount, showUnreadOnly]);

  const unreadNotifications = notifications.filter((n) => !n.read);

  return (
    <div className={bg.page}>
      <Header
        title="Notifications"
        subtitle="Stay updated with your financial activities"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={cn('text-3xl font-bold', text.primary)}>Notifications</h1>
            <p className={cn('text-sm mt-1', text.secondary)}>
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={<Filter className="w-4 h-4" />}
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            >
              {showUnreadOnly ? 'Show All' : 'Unread Only'}
            </Button>
            {unreadCount > 0 && (
              <Button
                variant="outline"
                icon={<Check className="w-4 h-4" />}
                onClick={markAllAsRead}
              >
                Mark All Read
              </Button>
            )}
            <Button
              variant="outline"
              icon={<Trash2 className="w-4 h-4" />}
              onClick={() => {
                if (confirm('Delete all read notifications?')) {
                  deleteReadNotifications();
                }
              }}
            >
              Clear Read
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className={cn('text-gray-500 dark:text-gray-400')}>Loading notifications...</p>
          </div>
        ) : (
          <NotificationsList
            notifications={showUnreadOnly ? unreadNotifications : notifications}
            onMarkAsRead={(id) => {
              useNotificationsStore.getState().markAsRead(id);
            }}
            onDelete={(id) => {
              useNotificationsStore.getState().deleteNotification(id);
            }}
          />
        )}

        {showPreferences && (
          <div className="mt-6">
            <NotificationPreferences onClose={() => setShowPreferences(false)} />
          </div>
        )}
      </main>
    </div>
  );
};


