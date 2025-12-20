import { notificationService } from './notifications-service';

export function seedNotifications() {
  const notifications = [
    {
      title: 'Welcome to InvestIQ!',
      message: 'Get started by adding your first wallet or transaction',
      type: 'info' as const,
      priority: 'low' as const,
      actionUrl: '/wallets',
      actionLabel: 'Add Wallet',
    },
    {
      title: 'Transaction Completed',
      message: 'Your payment of $1,250.00 to Sarah Johnson has been completed',
      type: 'success' as const,
      priority: 'medium' as const,
      actionUrl: '/transactions',
      actionLabel: 'View Transaction',
    },
    {
      title: 'Investment Alert',
      message: 'Your portfolio has increased by 5.2% this week',
      type: 'investment' as const,
      priority: 'high' as const,
      actionUrl: '/investments',
      actionLabel: 'View Portfolio',
    },
    {
      title: 'Bill Reminder',
      message: 'Your credit card payment is due in 3 days',
      type: 'reminder' as const,
      priority: 'high' as const,
      actionUrl: '/wallets',
      actionLabel: 'View Wallets',
    },
    {
      title: 'Monthly Report Ready',
      message: 'Your monthly financial report is ready for review',
      type: 'info' as const,
      priority: 'medium' as const,
      actionUrl: '/reports',
      actionLabel: 'View Report',
    },
  ];

  notifications.forEach((notif) => {
    try {
      notificationService.create(notif);
    } catch (error) {
      console.error('Error seeding notification:', error);
    }
  });

  console.log(`Seeded ${notifications.length} notifications`);
}


