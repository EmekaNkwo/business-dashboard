import db from './db';
import { seedAll } from './db-seed';

let isSeeded = false;
let isSeeding = false;
let seedPromise: Promise<void> | null = null;

/**
 * Check if database needs seeding and seed it automatically
 */
export async function ensureDatabaseSeeded() {
  // If already seeded in this session, skip
  if (isSeeded) {
    return;
  }

  // If currently seeding, wait for that to complete
  if (isSeeding && seedPromise) {
    return seedPromise;
  }

  // Prevent multiple simultaneous seeding attempts
  if (isSeeding) {
    return;
  }

  seedPromise = (async () => {
    try {
      isSeeding = true;
      
      // Check if database is empty by counting wallets
      const walletCount = db.prepare('SELECT COUNT(*) as count FROM wallets').get() as { count: number };
      
      // If no wallets exist, seed the database
      if (walletCount.count === 0) {
        console.log('Database is empty. Seeding initial data...');
        seedAll();
        isSeeded = true;
        console.log('Database seeded successfully!');
      } else {
        isSeeded = true;
        console.log('Database already contains data. Skipping seed.');
      }
    } catch (error) {
      console.error('Error checking/seeding database:', error);
      throw error;
    } finally {
      isSeeding = false;
      seedPromise = null;
    }
  })();

  return seedPromise;
}

// Auto-seed on module load (server-side only)
if (typeof window === 'undefined') {
  // Use setImmediate to ensure database is initialized first
  setImmediate(() => {
    ensureDatabaseSeeded().catch((error) => {
      console.error('Failed to auto-seed database:', error);
    });
  });
}

