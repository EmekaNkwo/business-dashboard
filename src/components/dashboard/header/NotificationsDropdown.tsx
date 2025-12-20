'use client';

import { Bell, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { DropdownPopover } from '../../ui/DropdownPopover';
import { NotificationsList } from '../notifications/NotificationsList';
import { useNotificationsStore } from '@/store/notificationsStore';
import { text, cn } from '@/lib/theme';
import Link from 'next/link';

interface NotificationsDropdownProps {
  trigger: React.ReactNode;
}

export const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  trigger,
}) => {
  const {
    notifications,
    unreadCount,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    fetchUnreadCount,
  } = useNotificationsStore();

  useEffect(() => {
    fetchNotifications(true); // Fetch only unread
    fetchUnreadCount();
  }, [fetchNotifications, fetchUnreadCount]);

  return (
    <DropdownPopover
      trigger={trigger}
      title={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            Notifications
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-orange-500 text-white text-xs font-medium rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Mark all as read"
            >
              <Check className={cn('w-4 h-4', text.secondary)} />
            </button>
          )}
        </div>
      }
      icon={Bell}
      width="lg"
      side="bottom"
      align="end"
      footer={
        <Link href="/notifications" className={cn('w-full text-sm font-medium text-center block', text.primary, 'hover:underline')}>
          View all notifications
        </Link>
      }
    >
      <NotificationsList
        notifications={notifications.slice(0, 5)}
        onMarkAsRead={markAsRead}
      />
    </DropdownPopover>
  );
};
