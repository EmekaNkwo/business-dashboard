import db from './db';

export interface Integration {
  id: string;
  userId: string;
  name: string;
  type: 'banking' | 'accounting' | 'payment' | 'storage' | 'email' | 'other';
  provider: string;
  status: 'active' | 'inactive' | 'error' | 'pending';
  config: Record<string, any>;
  credentials?: Record<string, any>;
  lastSync?: string;
  syncFrequency: 'manual' | 'hourly' | 'daily' | 'weekly';
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface IntegrationLog {
  id: string;
  integrationId: string;
  type: 'sync' | 'error' | 'webhook' | 'auth';
  status: 'success' | 'failed' | 'pending';
  message?: string;
  data?: Record<string, any>;
  createdAt: string;
}

export const integrationsService = {
  // Integration CRUD
  getAll: (userId: string = 'default'): Integration[] => {
    const stmt = db.prepare('SELECT * FROM integrations WHERE userId = ? ORDER BY createdAt DESC');
    const rows = stmt.all(userId) as any[];
    return rows.map((row) => ({
      ...row,
      config: JSON.parse(row.config),
      credentials: row.credentials ? JSON.parse(row.credentials) : undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    }));
  },

  getById: (id: string): Integration | undefined => {
    const stmt = db.prepare('SELECT * FROM integrations WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      config: JSON.parse(row.config),
      credentials: row.credentials ? JSON.parse(row.credentials) : undefined,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
    };
  },

  create: (integration: Omit<Integration, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Integration => {
    const id = integration.id || `integration-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO integrations (
        id, userId, name, type, provider, status, config, credentials,
        lastSync, syncFrequency, metadata
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      integration.userId,
      integration.name,
      integration.type,
      integration.provider,
      integration.status,
      JSON.stringify(integration.config),
      integration.credentials ? JSON.stringify(integration.credentials) : null,
      integration.lastSync || null,
      integration.syncFrequency,
      integration.metadata ? JSON.stringify(integration.metadata) : null
    );

    return integrationsService.getById(id)!;
  },

  update: (id: string, updates: Partial<Integration>): Integration | undefined => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
        if (key === 'config' || key === 'credentials' || key === 'metadata') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) {
      return integrationsService.getById(id);
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE integrations SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return integrationsService.getById(id);
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM integrations WHERE id = ?');
    stmt.run(id);
  },

  // Sync operations
  sync: async (id: string): Promise<{ success: boolean; message: string; data?: any }> => {
    const integration = integrationsService.getById(id);
    if (!integration) {
      return { success: false, message: 'Integration not found' };
    }

    try {
      // Log sync start
      integrationsService.log(id, 'sync', 'pending', 'Sync started');

      // Simulate sync based on integration type
      let result: any = {};
      
      switch (integration.type) {
        case 'banking':
          result = await integrationsService.syncBanking(integration);
          break;
        case 'accounting':
          result = await integrationsService.syncAccounting(integration);
          break;
        case 'payment':
          result = await integrationsService.syncPayment(integration);
          break;
        default:
          result = { success: true, message: 'Sync completed', data: {} };
      }

      // Update last sync time
      integrationsService.update(id, {
        lastSync: new Date().toISOString(),
        status: result.success ? 'active' : 'error',
      });

      // Log sync result
      integrationsService.log(
        id,
        'sync',
        result.success ? 'success' : 'failed',
        result.message,
        result.data
      );

      return result;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      integrationsService.log(id, 'error', 'failed', errorMessage);
      integrationsService.update(id, { status: 'error' });
      return { success: false, message: errorMessage };
    }
  },

  syncBanking: async (integration: Integration): Promise<{ success: boolean; message: string; data?: any }> => {
    // Simulate banking API sync
    return {
      success: true,
      message: 'Banking data synced successfully',
      data: { transactions: 15, accounts: 3 },
    };
  },

  syncAccounting: async (integration: Integration): Promise<{ success: boolean; message: string; data?: any }> => {
    // Simulate accounting software sync
    return {
      success: true,
      message: 'Accounting data synced successfully',
      data: { invoices: 8, expenses: 12 },
    };
  },

  syncPayment: async (integration: Integration): Promise<{ success: boolean; message: string; data?: any }> => {
    // Simulate payment processor sync
    return {
      success: true,
      message: 'Payment data synced successfully',
      data: { payments: 5, refunds: 1 },
    };
  },

  // Logs
  getLogs: (integrationId: string, limit: number = 50): IntegrationLog[] => {
    const stmt = db.prepare(`
      SELECT * FROM integration_logs
      WHERE integrationId = ?
      ORDER BY createdAt DESC
      LIMIT ?
    `);
    const rows = stmt.all(integrationId, limit) as any[];
    return rows.map((row) => ({
      ...row,
      data: row.data ? JSON.parse(row.data) : undefined,
    }));
  },

  log: (integrationId: string, type: IntegrationLog['type'], status: IntegrationLog['status'], message?: string, data?: Record<string, any>): void => {
    const id = `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO integration_logs (id, integrationId, type, status, message, data)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      integrationId,
      type,
      status,
      message || null,
      data ? JSON.stringify(data) : null
    );
  },

  // Available providers
  getAvailableProviders: (type?: Integration['type']) => Array<{ name: string; type: Integration['type']; description: string; icon?: string }> => {
    const providers = [
      { name: 'Plaid', type: 'banking' as const, description: 'Connect bank accounts and credit cards', icon: '🏦' },
      { name: 'Stripe', type: 'payment' as const, description: 'Payment processing and transactions', icon: '💳' },
      { name: 'PayPal', type: 'payment' as const, description: 'PayPal account integration', icon: '💰' },
      { name: 'QuickBooks', type: 'accounting' as const, description: 'QuickBooks accounting software', icon: '📊' },
      { name: 'Xero', type: 'accounting' as const, description: 'Xero accounting platform', icon: '📈' },
      { name: 'Google Drive', type: 'storage' as const, description: 'Store receipts and documents', icon: '☁️' },
      { name: 'Dropbox', type: 'storage' as const, description: 'Cloud storage for files', icon: '📁' },
      { name: 'Gmail', type: 'email' as const, description: 'Email notifications and receipts', icon: '📧' },
    ];

    return type ? providers.filter((p) => p.type === type) : providers;
  },
};


