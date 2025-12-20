import db from './db';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'transaction' | 'wallet' | 'investment' | 'reminder';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  readAt?: string;
}

export interface NotificationPreferences {
  id: string;
  userId: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
  transactionNotifications: boolean;
  walletNotifications: boolean;
  investmentNotifications: boolean;
  reminderNotifications: boolean;
  marketingNotifications: boolean;
  createdAt: string;
  updatedAt: string;
}

export const notificationService = {
  getAll: (unreadOnly: boolean = false): Notification[] => {
    let query = 'SELECT * FROM notifications';
    if (unreadOnly) {
      query += ' WHERE read = 0';
    }
    query += ' ORDER BY createdAt DESC';
    const stmt = db.prepare(query);
    const rows = stmt.all() as any[];
    return rows.map((row) => ({
      ...row,
      read: row.read === 1,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    }));
  },

  getById: (id: string): Notification | undefined => {
    const stmt = db.prepare('SELECT * FROM notifications WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      read: row.read === 1,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    };
  },

  getUnreadCount: (): number => {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM notifications WHERE read = 0');
    const result = stmt.get() as { count: number };
    return result.count;
  },

  create: (notification: Omit<Notification, 'id' | 'createdAt' | 'read' | 'readAt'> & { id?: string }): Notification => {
    const id = notification.id || `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO notifications (
        id, title, message, type, priority, actionUrl, actionLabel, metadata
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      notification.title,
      notification.message,
      notification.type,
      notification.priority,
      notification.actionUrl || null,
      notification.actionLabel || null,
      notification.metadata ? JSON.stringify(notification.metadata) : null
    );

    return notificationService.getById(id)!;
  },

  markAsRead: (id: string): void => {
    const stmt = db.prepare(`
      UPDATE notifications
      SET read = 1, readAt = datetime('now')
      WHERE id = ?
    `);
    stmt.run(id);
  },

  markAllAsRead: (): void => {
    const stmt = db.prepare(`
      UPDATE notifications
      SET read = 1, readAt = datetime('now')
      WHERE read = 0
    `);
    stmt.run();
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM notifications WHERE id = ?');
    stmt.run(id);
  },

  deleteAll: (): void => {
    const stmt = db.prepare('DELETE FROM notifications');
    stmt.run();
  },

  deleteRead: (): void => {
    const stmt = db.prepare('DELETE FROM notifications WHERE read = 1');
    stmt.run();
  },

  getPreferences: (userId: string = 'default'): NotificationPreferences | undefined => {
    const stmt = db.prepare('SELECT * FROM notification_preferences WHERE userId = ?');
    const row = stmt.get(userId) as any;
    if (!row) {
      // Create default preferences
      return notificationService.createPreferences(userId);
    }
    return {
      ...row,
      emailEnabled: row.emailEnabled === 1,
      pushEnabled: row.pushEnabled === 1,
      transactionNotifications: row.transactionNotifications === 1,
      walletNotifications: row.walletNotifications === 1,
      investmentNotifications: row.investmentNotifications === 1,
      reminderNotifications: row.reminderNotifications === 1,
      marketingNotifications: row.marketingNotifications === 1,
    };
  },

  createPreferences: (userId: string = 'default'): NotificationPreferences => {
    const id = `pref-${userId}-${Date.now()}`;
    const stmt = db.prepare(`
      INSERT INTO notification_preferences (
        id, userId, emailEnabled, pushEnabled, transactionNotifications,
        walletNotifications, investmentNotifications, reminderNotifications, marketingNotifications
      ) VALUES (?, ?, 1, 1, 1, 1, 1, 1, 0)
    `);

    stmt.run(id, userId);
    return notificationService.getPreferences(userId)!;
  },

  updatePreferences: (userId: string, preferences: Partial<NotificationPreferences>): NotificationPreferences => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(preferences).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'userId' && key !== 'createdAt' && key !== 'updatedAt' && value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value ? 1 : 0);
      }
    });

    if (fields.length === 0) {
      return notificationService.getPreferences(userId)!;
    }

    fields.push('updatedAt = datetime("now")');
    values.push(userId);

    const stmt = db.prepare(`UPDATE notification_preferences SET ${fields.join(', ')} WHERE userId = ?`);
    stmt.run(...values);

    return notificationService.getPreferences(userId)!;
  },
};


