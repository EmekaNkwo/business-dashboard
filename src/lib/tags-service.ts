import db from './db';

export interface Tag {
  id: string;
  name: string;
  color: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EntityTag {
  id: string;
  entityType: 'transaction' | 'wallet' | 'activity' | 'receipt' | 'investment';
  entityId: string;
  tagId: string;
  createdAt: string;
}

export const tagService = {
  getAll: (): Tag[] => {
    const stmt = db.prepare('SELECT * FROM tags ORDER BY name ASC');
    return stmt.all() as Tag[];
  },

  getById: (id: string): Tag | undefined => {
    const stmt = db.prepare('SELECT * FROM tags WHERE id = ?');
    return stmt.get(id) as Tag | undefined;
  },

  getByName: (name: string): Tag | undefined => {
    const stmt = db.prepare('SELECT * FROM tags WHERE name = ?');
    return stmt.get(name) as Tag | undefined;
  },

  create: (tag: Omit<Tag, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Tag => {
    const id = tag.id || `tag-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO tags (id, name, color, description)
      VALUES (?, ?, ?, ?)
    `);

    stmt.run(
      id,
      tag.name,
      tag.color,
      tag.description || null
    );

    return tagService.getById(id)!;
  },

  update: (id: string, updates: Partial<Tag>): Tag => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt' && value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) {
      return tagService.getById(id)!;
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE tags SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return tagService.getById(id)!;
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM tags WHERE id = ?');
    stmt.run(id);
  },

  getTagsForEntity: (entityType: EntityTag['entityType'], entityId: string): Tag[] => {
    const stmt = db.prepare(`
      SELECT t.* FROM tags t
      INNER JOIN entity_tags et ON t.id = et.tagId
      WHERE et.entityType = ? AND et.entityId = ?
      ORDER BY t.name ASC
    `);
    return stmt.all(entityType, entityId) as Tag[];
  },

  addTagToEntity: (entityType: EntityTag['entityType'], entityId: string, tagId: string): void => {
    const id = `et-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO entity_tags (id, entityType, entityId, tagId)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(id, entityType, entityId, tagId);
  },

  removeTagFromEntity: (entityType: EntityTag['entityType'], entityId: string, tagId: string): void => {
    const stmt = db.prepare(`
      DELETE FROM entity_tags
      WHERE entityType = ? AND entityId = ? AND tagId = ?
    `);
    stmt.run(entityType, entityId, tagId);
  },

  getEntitiesByTag: (tagId: string, entityType?: EntityTag['entityType']): EntityTag[] => {
    let query = 'SELECT * FROM entity_tags WHERE tagId = ?';
    const params: any[] = [tagId];

    if (entityType) {
      query += ' AND entityType = ?';
      params.push(entityType);
    }

    query += ' ORDER BY createdAt DESC';
    const stmt = db.prepare(query);
    return stmt.all(...params) as EntityTag[];
  },

  getTagUsageCount: (tagId: string): number => {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM entity_tags WHERE tagId = ?');
    const result = stmt.get(tagId) as { count: number };
    return result.count;
  },
};


