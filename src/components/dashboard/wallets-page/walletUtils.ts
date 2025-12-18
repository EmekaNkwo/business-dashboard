import { WalletType, WalletStatus } from './walletsData';

export const getWalletTypeColor = (type: WalletType): string => {
  switch (type) {
    case 'checking':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'savings':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'investment':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'credit':
      return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'crypto':
      return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'business':
      return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getWalletTypeLabel = (type: WalletType): string => {
  switch (type) {
    case 'checking':
      return 'Checking';
    case 'savings':
      return 'Savings';
    case 'investment':
      return 'Investment';
    case 'credit':
      return 'Credit Card';
    case 'crypto':
      return 'Crypto';
    case 'business':
      return 'Business';
    default:
      return 'Unknown';
  }
};

export const getStatusColor = (status: WalletStatus): string => {
  switch (status) {
    case 'active':
      return 'bg-green-500';
    case 'inactive':
      return 'bg-gray-500';
    case 'frozen':
      return 'bg-yellow-500';
    case 'closed':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

export const getStatusLabel = (status: WalletStatus): string => {
  switch (status) {
    case 'active':
      return 'Active';
    case 'inactive':
      return 'Inactive';
    case 'frozen':
      return 'Frozen';
    case 'closed':
      return 'Closed';
    default:
      return 'Unknown';
  }
};

export const getWalletGradient = (color?: string): string => {
  const gradients: Record<string, string> = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    yellow: 'from-yellow-500 to-yellow-600',
    indigo: 'from-indigo-500 to-indigo-600',
    red: 'from-red-500 to-red-600',
  };
  return gradients[color || 'blue'] || gradients.blue;
};

