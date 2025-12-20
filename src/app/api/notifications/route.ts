import { NextResponse } from 'next/server';
import { notificationService } from '@/lib/notifications-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const unreadOnly = searchParams.get('unreadOnly') === 'true';
    const count = searchParams.get('count') === 'true';

    if (count) {
      const unreadCount = notificationService.getUnreadCount();
      return NextResponse.json({ count: unreadCount });
    }

    const notifications = notificationService.getAll(unreadOnly);
    return NextResponse.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const notification = notificationService.create(body);
    return NextResponse.json(notification);
  } catch (error) {
    console.error('Error creating notification:', error);
    return NextResponse.json({ error: 'Failed to create notification' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { action, id } = body;

    if (action === 'markAsRead' && id) {
      notificationService.markAsRead(id);
      return NextResponse.json({ success: true });
    }

    if (action === 'markAllAsRead') {
      notificationService.markAllAsRead();
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error updating notification:', error);
    return NextResponse.json({ error: 'Failed to update notification' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const action = searchParams.get('action');

    if (action === 'deleteAll') {
      notificationService.deleteAll();
      return NextResponse.json({ success: true });
    }

    if (action === 'deleteRead') {
      notificationService.deleteRead();
      return NextResponse.json({ success: true });
    }

    if (id) {
      notificationService.delete(id);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'ID or action required' }, { status: 400 });
  } catch (error) {
    console.error('Error deleting notification:', error);
    return NextResponse.json({ error: 'Failed to delete notification' }, { status: 500 });
  }
}


