export type WalletType = 'checking' | 'savings' | 'investment' | 'credit' | 'crypto' | 'business';
export type WalletStatus = 'active' | 'inactive' | 'frozen' | 'closed';

export interface Wallet {
  id: string;
  name: string;
  type: WalletType;
  status: WalletStatus;
  balance: string;
  currency: string;
  accountNumber?: string;
  bankName?: string;
  cardNumber?: string;
  expiryDate?: string;
  holderName?: string;
  icon?: string;
  color?: string;
  transactions?: number;
  lastTransaction?: string;
}

export const wallets: Wallet[] = [
  {
    id: '1',
    name: 'Primary Checking',
    type: 'checking',
    status: 'active',
    balance: '12,450.00',
    currency: 'USD',
    accountNumber: '****1234',
    bankName: 'Chase Bank',
    holderName: 'Uzul',
    icon: '💳',
    color: 'blue',
    transactions: 45,
    lastTransaction: '2 hours ago',
  },
  {
    id: '2',
    name: 'Savings Account',
    type: 'savings',
    status: 'active',
    balance: '45,230.50',
    currency: 'USD',
    accountNumber: '****5678',
    bankName: 'Wells Fargo',
    holderName: 'Uzul',
    icon: '💰',
    color: 'green',
    transactions: 12,
    lastTransaction: '1 day ago',
  },
  {
    id: '3',
    name: 'Investment Portfolio',
    type: 'investment',
    status: 'active',
    balance: '125,890.75',
    currency: 'USD',
    accountNumber: '****9012',
    bankName: 'Fidelity',
    holderName: 'Uzul',
    icon: '📈',
    color: 'purple',
    transactions: 8,
    lastTransaction: '3 days ago',
  },
  {
    id: '4',
    name: 'Credit Card',
    type: 'credit',
    status: 'active',
    balance: '2,340.00',
    currency: 'USD',
    cardNumber: '****3456',
    bankName: 'American Express',
    expiryDate: '12/25',
    holderName: 'Uzul',
    icon: '💳',
    color: 'orange',
    transactions: 67,
    lastTransaction: '5 hours ago',
  },
  {
    id: '5',
    name: 'Bitcoin Wallet',
    type: 'crypto',
    status: 'active',
    balance: '0.045',
    currency: 'BTC',
    accountNumber: 'bc1q...xyz',
    bankName: 'Coinbase',
    holderName: 'Uzul',
    icon: '₿',
    color: 'yellow',
    transactions: 23,
    lastTransaction: '1 week ago',
  },
  {
    id: '6',
    name: 'Business Account',
    type: 'business',
    status: 'active',
    balance: '89,560.00',
    currency: 'USD',
    accountNumber: '****7890',
    bankName: 'Bank of America',
    holderName: 'Uzul Business',
    icon: '🏢',
    color: 'indigo',
    transactions: 34,
    lastTransaction: '6 hours ago',
  },
  {
    id: '7',
    name: 'Emergency Fund',
    type: 'savings',
    status: 'active',
    balance: '30,000.00',
    currency: 'USD',
    accountNumber: '****2468',
    bankName: 'Ally Bank',
    holderName: 'Uzul',
    icon: '🛡️',
    color: 'red',
    transactions: 3,
    lastTransaction: '2 weeks ago',
  },
  {
    id: '8',
    name: 'Ethereum Wallet',
    type: 'crypto',
    status: 'active',
    balance: '2.5',
    currency: 'ETH',
    accountNumber: '0x1234...abcd',
    bankName: 'MetaMask',
    holderName: 'Uzul',
    icon: 'Ξ',
    color: 'blue',
    transactions: 15,
    lastTransaction: '4 days ago',
  },
];

