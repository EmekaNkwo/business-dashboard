import { NextResponse } from 'next/server';
import { seedAll } from '@/lib/db-seed';

export async function POST() {
  try {
    seedAll();
    return NextResponse.json({ success: true, message: 'Database seeded successfully' });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}

