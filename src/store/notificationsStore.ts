import { create } from 'zustand';
import { Notification, NotificationPreferences } from '@/lib/notifications-service';

interface NotificationsState {
  notifications: Notification[];
  preferences: NotificationPreferences | null;
  unreadCount: number;
  loading: boolean;
  error: string | null;

  // Actions
  fetchNotifications: (unreadOnly?: boolean) => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  createNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read' | 'readAt'>) => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  deleteAllNotifications: () => Promise<void>;
  deleteReadNotifications: () => Promise<void>;
  fetchPreferences: (userId?: string) => Promise<void>;
  updatePreferences: (userId: string, preferences: Partial<NotificationPreferences>) => Promise<void>;
}

export const useNotificationsStore = create<NotificationsState>((set, get) => ({
  notifications: [],
  preferences: null,
  unreadCount: 0,
  loading: false,
  error: null,

  fetchNotifications: async (unreadOnly = false) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/notifications?unreadOnly=${unreadOnly}`);
      if (!response.ok) throw new Error('Failed to fetch notifications');
      const data = await response.json();
      set({ notifications: data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  fetchUnreadCount: async () => {
    try {
      const response = await fetch('/api/notifications?count=true');
      if (!response.ok) throw new Error('Failed to fetch unread count');
      const data = await response.json();
      set({ unreadCount: data.count });
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  },

  createNotification: async (notification) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(notification),
      });

      if (!response.ok) throw new Error('Failed to create notification');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
      set({ loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  markAsRead: async (id) => {
    try {
      const response = await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markAsRead', id }),
      });

      if (!response.ok) throw new Error('Failed to mark notification as read');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  },

  markAllAsRead: async () => {
    try {
      const response = await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markAllAsRead' }),
      });

      if (!response.ok) throw new Error('Failed to mark all as read');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  },

  deleteNotification: async (id) => {
    try {
      const response = await fetch(`/api/notifications?id=${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete notification');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  },

  deleteAllNotifications: async () => {
    try {
      const response = await fetch('/api/notifications?action=deleteAll', { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete all notifications');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
    } catch (error) {
      console.error('Error deleting all notifications:', error);
    }
  },

  deleteReadNotifications: async () => {
    try {
      const response = await fetch('/api/notifications?action=deleteRead', { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete read notifications');
      await get().fetchNotifications();
      await get().fetchUnreadCount();
    } catch (error) {
      console.error('Error deleting read notifications:', error);
    }
  },

  fetchPreferences: async (userId = 'default') => {
    try {
      const response = await fetch(`/api/notifications/preferences?userId=${userId}`);
      if (!response.ok) throw new Error('Failed to fetch preferences');
      const data = await response.json();
      set({ preferences: data });
    } catch (error) {
      console.error('Error fetching preferences:', error);
    }
  },

  updatePreferences: async (userId, preferences) => {
    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, ...preferences }),
      });

      if (!response.ok) throw new Error('Failed to update preferences');
      const data = await response.json();
      set({ preferences: data });
    } catch (error) {
      console.error('Error updating preferences:', error);
    }
  },
}));


