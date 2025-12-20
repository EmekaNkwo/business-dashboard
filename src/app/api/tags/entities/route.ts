import { NextResponse } from 'next/server';
import { tagService } from '@/lib/tags-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { entityType, entityId, tagId } = body;

    if (!entityType || !entityId || !tagId) {
      return NextResponse.json({ error: 'entityType, entityId, and tagId are required' }, { status: 400 });
    }

    tagService.addTagToEntity(entityType, entityId, tagId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error adding tag to entity:', error);
    return NextResponse.json({ error: 'Failed to add tag to entity' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const entityType = searchParams.get('entityType');
    const entityId = searchParams.get('entityId');
    const tagId = searchParams.get('tagId');

    if (!entityType || !entityId || !tagId) {
      return NextResponse.json({ error: 'entityType, entityId, and tagId are required' }, { status: 400 });
    }

    tagService.removeTagFromEntity(entityType as any, entityId, tagId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing tag from entity:', error);
    return NextResponse.json({ error: 'Failed to remove tag from entity' }, { status: 500 });
  }
}


