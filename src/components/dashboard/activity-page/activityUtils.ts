import { ActivityType, ActivityStatus } from './activityPageData';

export const getActivityTypeColor = (type: ActivityType): string => {
  switch (type) {
    case 'income':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'expense':
      return 'bg-red-100 text-red-700 border-red-200';
    case 'investment':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'payment':
      return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'transfer':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'subscription':
      return 'bg-pink-100 text-pink-700 border-pink-200';
    case 'transaction':
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getStatusColor = (status: ActivityStatus): string => {
  switch (status) {
    case 'completed':
      return 'bg-green-500';
    case 'pending':
      return 'bg-yellow-500';
    case 'processing':
      return 'bg-blue-500';
    case 'failed':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

export const getStatusLabel = (status: ActivityStatus): string => {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'pending':
      return 'Pending';
    case 'processing':
      return 'Processing';
    case 'failed':
      return 'Failed';
    default:
      return 'Unknown';
  }
};

export const getAmountColor = (amount: string): string => {
  return amount.startsWith('+') ? 'text-green-600' : 'text-red-600';
};

