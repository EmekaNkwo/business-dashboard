'use client';

import { Bell, Check } from 'lucide-react';
import { useState } from 'react';
import { DropdownPopover } from '../../ui/DropdownPopover';
import { text, border, cn } from '@/lib/theme';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Payment Received',
    message: 'You received $1,250.00 from Sarah Johnson',
    time: '5 min ago',
    unread: true,
    type: 'success',
  },
  {
    id: '2',
    title: 'Investment Alert',
    message: 'Your portfolio has increased by 5.2% this week',
    time: '1 hour ago',
    unread: true,
    type: 'info',
  },
  {
    id: '3',
    title: 'Security Alert',
    message: 'New login detected from a new device',
    time: '2 hours ago',
    unread: true,
    type: 'warning',
  },
  {
    id: '4',
    title: 'Transaction Completed',
    message: 'Your transfer of $500.00 has been completed',
    time: '3 hours ago',
    unread: false,
    type: 'success',
  },
  {
    id: '5',
    title: 'Bill Reminder',
    message: 'Your credit card payment is due in 3 days',
    time: '1 day ago',
    unread: false,
    type: 'warning',
  },
];

interface NotificationsDropdownProps {
  trigger: React.ReactNode;
}

export const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
  trigger,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, unread: false } : notif))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, unread: false })));
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const getTypeColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'error':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      default:
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
    }
  };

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
              onClick={handleMarkAllAsRead}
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
        <button className={cn('w-full text-sm font-medium text-center', 'text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-500')}>
          View all notifications
        </button>
      }
    >
      {notifications.length === 0 ? (
        <div className="p-8 text-center">
          <p className={cn('text-sm', text.tertiary)}>No notifications</p>
        </div>
      ) : (
        <div className={cn('divide-y', border.default)}>
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                'p-4 cursor-pointer transition-colors',
                'hover:bg-gray-50 dark:hover:bg-gray-700',
                notification.unread && 'bg-blue-50/50 dark:bg-blue-900/20'
              )}
              onClick={() => handleMarkAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                    notification.unread ? 'bg-orange-500' : 'bg-transparent'
                  )}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className={cn('text-sm font-semibold', text.primary)}>
                      {notification.title}
                    </p>
                    <span
                      className={cn('px-2 py-0.5 rounded text-xs font-medium', getTypeColor(notification.type))}
                    >
                      {notification.type}
                    </span>
                  </div>
                  <p className={cn('text-sm mb-1', text.secondary)}>{notification.message}</p>
                  <p className={cn('text-xs', text.tertiary)}>{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DropdownPopover>
  );
};
