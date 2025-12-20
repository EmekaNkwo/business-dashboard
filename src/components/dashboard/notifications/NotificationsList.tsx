'use client';

import { Notification } from '@/lib/notifications-service';
import { useNotificationsStore } from '@/store/notificationsStore';
import { Check, Trash2, ExternalLink } from 'lucide-react';
import { text, cn, bg, border } from '@/lib/theme';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

interface NotificationsListProps {
  notifications: Notification[];
  onMarkAsRead?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const getTypeColor = (type: Notification['type']) => {
  switch (type) {
    case 'success':
      return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
    case 'warning':
      return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
    case 'error':
      return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
    case 'transaction':
      return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
    case 'wallet':
      return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400';
    case 'investment':
      return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400';
    case 'reminder':
      return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400';
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
  }
};

export const NotificationsList: React.FC<NotificationsListProps> = ({
  notifications,
  onMarkAsRead,
  onDelete,
}) => {
  if (notifications.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className={cn('text-sm', text.tertiary)}>No notifications</p>
      </div>
    );
  }

  return (
    <div className={cn('divide-y', border.light)}>
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            'p-4 cursor-pointer transition-colors',
            bg.cardHover,
            !notification.read ? 'bg-blue-50/50 dark:bg-blue-900/20' : ''
          )}
          onClick={() => {
            if (!notification.read && onMarkAsRead) {
              onMarkAsRead(notification.id);
            }
            if (notification.actionUrl) {
              window.location.href = notification.actionUrl;
            }
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className={cn(
                'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                !notification.read ? 'bg-orange-500' : 'bg-transparent'
              )}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className={cn('text-sm font-semibold', text.primary)}>
                  {notification.title}
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className={cn('px-2 py-0.5 rounded text-xs font-medium', getTypeColor(notification.type))}
                  >
                    {notification.type}
                  </span>
                  {notification.priority === 'urgent' && (
                    <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-medium rounded">
                      Urgent
                    </span>
                  )}
                </div>
              </div>
              <p className={cn('text-sm mb-1', text.secondary)}>{notification.message}</p>
              <div className="flex items-center justify-between mt-2">
                <p className={cn('text-xs', text.tertiary)}>
                  {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                </p>
                <div className="flex items-center gap-2">
                  {notification.actionUrl && (
                    <Link
                      href={notification.actionUrl}
                      onClick={(e) => e.stopPropagation()}
                      className={cn('text-xs flex items-center gap-1', text.primary + ' hover:underline')}
                    >
                      <ExternalLink className="w-3 h-3" />
                      {notification.actionLabel || 'View'}
                    </Link>
                  )}
                  {!notification.read && onMarkAsRead && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMarkAsRead(notification.id);
                      }}
                      className={cn('p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
                      title="Mark as read"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(notification.id);
                      }}
                      className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

