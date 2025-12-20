import db from './db';
import fs from 'fs';
import path from 'path';

export interface Receipt {
  id: string;
  transactionId?: string;
  fileName: string;
  filePath: string;
  fileSize?: number;
  mimeType?: string;
  uploadDate: string;
  description?: string;
  amount?: string;
  merchant?: string;
  category?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// On Vercel, use /tmp directory (writable but ephemeral)
// In production, you should use cloud storage (S3, Cloudinary, etc.)
const isVercel = process.env.VERCEL === '1' || process.env.VERCEL_ENV;
const receiptsDir = isVercel
  ? path.join('/tmp', 'receipts')
  : path.join(process.cwd(), 'data', 'receipts');

if (!fs.existsSync(receiptsDir)) {
  fs.mkdirSync(receiptsDir, { recursive: true });
}

export const receiptService = {
  getAll: (): Receipt[] => {
    const stmt = db.prepare('SELECT * FROM receipts ORDER BY uploadDate DESC');
    const rows = stmt.all() as any[];
    return rows.map((row) => ({
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : [],
    }));
  },

  getById: (id: string): Receipt | undefined => {
    const stmt = db.prepare('SELECT * FROM receipts WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : [],
    };
  },

  getByTransactionId: (transactionId: string): Receipt[] => {
    const stmt = db.prepare('SELECT * FROM receipts WHERE transactionId = ? ORDER BY uploadDate DESC');
    const rows = stmt.all(transactionId) as any[];
    return rows.map((row) => ({
      ...row,
      tags: row.tags ? JSON.parse(row.tags) : [],
    }));
  },

  create: (receipt: Omit<Receipt, 'id' | 'createdAt' | 'updatedAt' | 'uploadDate'> & { id?: string }): Receipt => {
    const id = receipt.id || `receipt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO receipts (
        id, transactionId, fileName, filePath, fileSize, mimeType,
        description, amount, merchant, category, tags
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      receipt.transactionId || null,
      receipt.fileName,
      receipt.filePath,
      receipt.fileSize || null,
      receipt.mimeType || null,
      receipt.description || null,
      receipt.amount || null,
      receipt.merchant || null,
      receipt.category || null,
      receipt.tags ? JSON.stringify(receipt.tags) : null
    );

    return receiptService.getById(id)!;
  },

  update: (id: string, updates: Partial<Receipt>): Receipt => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt' && value !== undefined) {
        if (key === 'tags' && Array.isArray(value)) {
          fields.push('tags = ?');
          values.push(JSON.stringify(value));
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) {
      return receiptService.getById(id)!;
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE receipts SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return receiptService.getById(id)!;
  },

  delete: (id: string): void => {
    const receipt = receiptService.getById(id);
    if (receipt) {
      // Delete the file
      const filePath = path.join(receiptsDir, receipt.filePath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const stmt = db.prepare('DELETE FROM receipts WHERE id = ?');
    stmt.run(id);
  },

  getStoragePath: (fileName: string): string => {
    return path.join(receiptsDir, fileName);
  },
};


