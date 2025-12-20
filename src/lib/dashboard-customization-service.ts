import db from './db';

export interface DashboardWidget {
  id: string;
  userId: string;
  widgetType: 'summary' | 'transactions' | 'wallets' | 'investments' | 'charts' | 'activity' | 'reports' | 'custom';
  position: number;
  size: 'small' | 'medium' | 'large' | 'full';
  config?: Record<string, any>;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardLayout {
  id: string;
  userId: string;
  name: string;
  isDefault: boolean;
  layout: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export const dashboardCustomizationService = {
  // Widgets
  getWidgets: (userId: string = 'default'): DashboardWidget[] => {
    const stmt = db.prepare('SELECT * FROM dashboard_widgets WHERE userId = ? ORDER BY position ASC');
    const rows = stmt.all(userId) as any[];
    return rows.map((row) => ({
      ...row,
      config: row.config ? JSON.parse(row.config) : undefined,
      visible: row.visible === 1,
    }));
  },

  getWidget: (id: string): DashboardWidget | undefined => {
    const stmt = db.prepare('SELECT * FROM dashboard_widgets WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      config: row.config ? JSON.parse(row.config) : undefined,
      visible: row.visible === 1,
    };
  },

  createWidget: (widget: Omit<DashboardWidget, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): DashboardWidget => {
    const id = widget.id || `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO dashboard_widgets (id, userId, widgetType, position, size, config, visible)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      widget.userId,
      widget.widgetType,
      widget.position,
      widget.size,
      widget.config ? JSON.stringify(widget.config) : null,
      widget.visible ? 1 : 0
    );

    return dashboardCustomizationService.getWidget(id)!;
  },

  updateWidget: (id: string, updates: Partial<DashboardWidget>): DashboardWidget | undefined => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
        if (key === 'config') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else if (key === 'visible') {
          fields.push(`${key} = ?`);
          values.push(value ? 1 : 0);
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) {
      return dashboardCustomizationService.getWidget(id);
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE dashboard_widgets SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return dashboardCustomizationService.getWidget(id);
  },

  deleteWidget: (id: string): void => {
    const stmt = db.prepare('DELETE FROM dashboard_widgets WHERE id = ?');
    stmt.run(id);
  },

  reorderWidgets: (userId: string, widgetIds: string[]): void => {
    const stmt = db.prepare('UPDATE dashboard_widgets SET position = ?, updatedAt = datetime("now") WHERE id = ? AND userId = ?');
    const updateMany = db.transaction((ids: string[]) => {
      ids.forEach((id, index) => {
        stmt.run(index, id, userId);
      });
    });
    updateMany(widgetIds);
  },

  // Layouts
  getLayouts: (userId: string = 'default'): DashboardLayout[] => {
    const stmt = db.prepare('SELECT * FROM dashboard_layouts WHERE userId = ? ORDER BY isDefault DESC, createdAt DESC');
    const rows = stmt.all(userId) as any[];
    return rows.map((row) => ({
      ...row,
      layout: JSON.parse(row.layout),
      isDefault: row.isDefault === 1,
    }));
  },

  getDefaultLayout: (userId: string = 'default'): DashboardLayout | undefined => {
    const stmt = db.prepare('SELECT * FROM dashboard_layouts WHERE userId = ? AND isDefault = 1 LIMIT 1');
    const row = stmt.get(userId) as any;
    if (!row) return undefined;
    return {
      ...row,
      layout: JSON.parse(row.layout),
      isDefault: row.isDefault === 1,
    };
  },

  getLayout: (id: string): DashboardLayout | undefined => {
    const stmt = db.prepare('SELECT * FROM dashboard_layouts WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      layout: JSON.parse(row.layout),
      isDefault: row.isDefault === 1,
    };
  },

  createLayout: (layout: Omit<DashboardLayout, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): DashboardLayout => {
    const id = layout.id || `layout-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // If this is set as default, unset other defaults
    if (layout.isDefault) {
      const unsetStmt = db.prepare('UPDATE dashboard_layouts SET isDefault = 0 WHERE userId = ?');
      unsetStmt.run(layout.userId);
    }

    const stmt = db.prepare(`
      INSERT INTO dashboard_layouts (id, userId, name, isDefault, layout)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      layout.userId,
      layout.name,
      layout.isDefault ? 1 : 0,
      JSON.stringify(layout.layout)
    );

    return dashboardCustomizationService.getLayout(id)!;
  },

  updateLayout: (id: string, updates: Partial<DashboardLayout>): DashboardLayout | undefined => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
        if (key === 'layout') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else if (key === 'isDefault') {
          fields.push(`${key} = ?`);
          values.push(value ? 1 : 0);
          
          // If setting as default, unset other defaults
          if (value) {
            const layout = dashboardCustomizationService.getLayout(id);
            if (layout) {
              const unsetStmt = db.prepare('UPDATE dashboard_layouts SET isDefault = 0 WHERE userId = ? AND id != ?');
              unsetStmt.run(layout.userId, id);
            }
          }
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) {
      return dashboardCustomizationService.getLayout(id);
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE dashboard_layouts SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return dashboardCustomizationService.getLayout(id);
  },

  deleteLayout: (id: string): void => {
    const stmt = db.prepare('DELETE FROM dashboard_layouts WHERE id = ?');
    stmt.run(id);
  },
};


