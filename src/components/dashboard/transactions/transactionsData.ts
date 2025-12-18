export interface Transaction {
  id: string;
  name: string;
  status: 'Completed' | 'Pending' | 'Disciplined' | 'Failed' | 'Processing';
  date: string;
  amount: string;
  type?: 'income' | 'expense';
  category?: string;
  walletId?: string;
}

export const transactions: Transaction[] = [
  {
    id: '#0399070',
    name: 'Guy Hawkins',
    status: 'Disciplined',
    date: 'May 20, 2024',
    amount: '$35.80',
    type: 'expense',
    category: 'Payment',
  },
  {
    id: '#1648250',
    name: 'Robert Fox',
    status: 'Pending',
    date: 'May 11, 2024',
    amount: '$23.00',
    type: 'expense',
    category: 'Transfer',
  },
  {
    id: '#2847391',
    name: 'Sarah Johnson',
    status: 'Completed',
    date: 'May 18, 2024',
    amount: '$1,250.00',
    type: 'income',
    category: 'Salary',
  },
  {
    id: '#3928472',
    name: 'Michael Chen',
    status: 'Completed',
    date: 'May 17, 2024',
    amount: '$450.50',
    type: 'income',
    category: 'Investment',
  },
  {
    id: '#485739',
    name: 'Emily Davis',
    status: 'Processing',
    date: 'May 16, 2024',
    amount: '$89.30',
    type: 'expense',
    category: 'Subscription',
  },
  {
    id: '#5928473',
    name: 'David Wilson',
    status: 'Completed',
    date: 'May 15, 2024',
    amount: '$2,340.00',
    type: 'income',
    category: 'Business',
  },
  {
    id: '#6847294',
    name: 'Lisa Anderson',
    status: 'Pending',
    date: 'May 14, 2024',
    amount: '$156.75',
    type: 'expense',
    category: 'Shopping',
  },
  {
    id: '#7846395',
    name: 'James Brown',
    status: 'Disciplined',
    date: 'May 13, 2024',
    amount: '$67.20',
    type: 'expense',
    category: 'Service',
  },
  {
    id: '#8947296',
    name: 'Maria Garcia',
    status: 'Completed',
    date: 'May 12, 2024',
    amount: '$890.00',
    type: 'income',
    category: 'Freelance',
  },
  {
    id: '#9847397',
    name: 'John Martinez',
    status: 'Failed',
    date: 'May 10, 2024',
    amount: '$234.50',
    type: 'expense',
    category: 'Payment',
  },
];

