export type TransactionStatus = 'Completed' | 'Pending' | 'Disciplined' | 'Failed' | 'Processing';

export const getStatusColor = (status: TransactionStatus): string => {
  switch (status) {
    case 'Completed':
      return 'text-green-600';
    case 'Pending':
      return 'text-yellow-600';
    case 'Disciplined':
      return 'text-blue-600';
    case 'Failed':
      return 'text-red-600';
    case 'Processing':
      return 'text-purple-600';
    default:
      return 'text-gray-600';
  }
};

export const getStatusDot = (status: TransactionStatus): string => {
  switch (status) {
    case 'Completed':
      return 'bg-green-500';
    case 'Pending':
      return 'bg-yellow-500';
    case 'Disciplined':
      return 'bg-blue-500';
    case 'Failed':
      return 'bg-red-500';
    case 'Processing':
      return 'bg-purple-500';
    default:
      return 'bg-gray-500';
  }
};

export const getStatusBg = (status: TransactionStatus): string => {
  switch (status) {
    case 'Completed':
      return 'bg-green-50';
    case 'Pending':
      return 'bg-yellow-50';
    case 'Disciplined':
      return 'bg-blue-50';
    case 'Failed':
      return 'bg-red-50';
    case 'Processing':
      return 'bg-purple-50';
    default:
      return 'bg-gray-50';
  }
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const getAvatarGradient = (name: string): string => {
  const gradients = [
    'from-blue-400 to-purple-400',
    'from-pink-400 to-red-400',
    'from-green-400 to-teal-400',
    'from-yellow-400 to-orange-400',
    'from-indigo-400 to-blue-400',
    'from-purple-400 to-pink-400',
  ];
  const index = name.charCodeAt(0) % gradients.length;
  return gradients[index];
};

