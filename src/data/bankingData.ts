// Static data for FineEdge Digital Banking App
// All amounts in PKR (Pakistani Rupees)

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  username: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'blocked';
}

export interface Account {
  id: string;
  accountNumber: string;
  accountType: 'current' | 'savings' | 'fixed-deposit' | ' salary';
  balance: number;
  currency: string;
  status: 'active' | 'blocked' | 'frozen';
  branch: string;
  openedDate: string;
  lastTransactionDate: string;
}

export interface Card {
  id: string;
  cardNumber: string;
  cardType: 'debit' | 'credit' | 'prepaid';
  brand: 'visa' | 'mastercard' | 'unionpay';
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  status: 'active' | 'blocked' | 'expired';
  dailyLimit: number;
  dailySpent: number;
  isVirtual: boolean;
  cardColor: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
  merchant: string;
  accountId: string;
  cardId?: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface BillPayment {
  id: string;
  billerName: string;
  billerType: 'utility' | 'telecom' | 'insurance' | 'government' | 'other';
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  lastPaidDate?: string;
}

export interface BankingProduct {
  id: string;
  name: string;
  description: string;
  type: 'account' | 'card' | 'loan' | 'investment' | 'insurance';
  icon: string;
  features: string[];
  minAmount?: number;
  maxAmount?: number;
  interestRate?: number;
  annualFee?: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  isAtmAvailable: boolean;
}

// Current user - Hassan Ali Mehdi
export const currentUser: User = {
  id: 'USR-001',
  name: 'Hassan Ali Mehdi',
  email: 'hassan.alimehdi@fineedge.pk',
  phone: '+92 300 1234567',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
  username: 'Hassan Ali Mehdi',
  joinDate: '2022-03-15',
  status: 'active',
};

// User's accounts
export const accounts: Account[] = [
  {
    id: 'ACC-001',
    accountNumber: 'PK12FINE0123456789001',
    accountType: 'savings',
    balance: 2450000.00,
    currency: 'PKR',
    status: 'active',
    branch: 'Main Branch, Lahore',
    openedDate: '2022-03-15',
    lastTransactionDate: '2026-03-14',
  },
  {
    id: 'ACC-002',
    accountNumber: 'PK12FINE0123456789002',
    accountType: 'current',
    balance: 850000.00,
    currency: 'PKR',
    status: 'active',
    branch: 'Main Branch, Lahore',
    openedDate: '2023-01-10',
    lastTransactionDate: '2026-03-13',
  },
  {
    id: 'ACC-003',
    accountNumber: 'PK12FINE0123456789003',
    accountType: 'fixed-deposit',
    balance: 500000.00,
    currency: 'PKR',
    status: 'active',
    branch: 'Main Branch, Lahore',
    openedDate: '2024-06-01',
    lastTransactionDate: '2024-06-01',
  },
];

// User's cards
export const cards: Card[] = [
  {
    id: 'CRD-001',
    cardNumber: '4532 1234 5678 9010',
    cardType: 'debit',
    brand: 'visa',
    cardholderName: 'HASSAN ALI MEHDI',
    expiryDate: '12/28',
    cvv: '123',
    status: 'active',
    dailyLimit: 500000,
    dailySpent: 45000,
    isVirtual: false,
    cardColor: '#1a1a2e',
  },
  {
    id: 'CRD-002',
    cardNumber: '5425 2334 3010 9876',
    cardType: 'debit',
    brand: 'mastercard',
    cardholderName: 'HASSAN ALI MEHDI',
    expiryDate: '09/27',
    cvv: '456',
    status: 'active',
    dailyLimit: 300000,
    dailySpent: 12000,
    isVirtual: false,
    cardColor: '#16213e',
  },
  {
    id: 'CRD-003',
    cardNumber: '6220 1234 5678 9012 3456',
    cardType: 'debit',
    brand: 'unionpay',
    cardholderName: 'HASSAN ALI MEHDI',
    expiryDate: '03/26',
    cvv: '789',
    status: 'active',
    dailyLimit: 100000,
    dailySpent: 0,
    isVirtual: true,
    cardColor: '#0f3460',
  },
];

// Recent transactions
export const transactions: Transaction[] = [
  {
    id: 'TXN-001',
    date: '2026-03-14',
    description: 'Online Shopping - Amazon',
    amount: 12500,
    type: 'debit',
    category: 'Shopping',
    merchant: 'Amazon',
    accountId: 'ACC-001',
    cardId: 'CRD-001',
    status: 'completed',
  },
  {
    id: 'TXN-002',
    date: '2026-03-13',
    description: 'Salary Deposit',
    amount: 350000,
    type: 'credit',
    category: 'Income',
    merchant: 'Employer',
    accountId: 'ACC-001',
    status: 'completed',
  },
  {
    id: 'TXN-003',
    date: '2026-03-12',
    description: 'Electricity Bill - LESCO',
    amount: 4500,
    type: 'debit',
    category: 'Utilities',
    merchant: 'LESCO',
    accountId: 'ACC-001',
    status: 'completed',
  },
  {
    id: 'TXN-004',
    date: '2026-03-11',
    description: 'Restaurant - Pizza Hut',
    amount: 2800,
    type: 'debit',
    category: 'Dining',
    merchant: 'Pizza Hut',
    accountId: 'ACC-001',
    cardId: 'CRD-001',
    status: 'completed',
  },
  {
    id: 'TXN-005',
    date: '2026-03-10',
    description: 'Mobile Load - Jazz',
    amount: 500,
    type: 'debit',
    category: 'Mobile',
    merchant: 'Jazz',
    accountId: 'ACC-001',
    status: 'completed',
  },
  {
    id: 'TXN-006',
    date: '2026-03-09',
    description: 'Fund Transfer to Ali Khan',
    amount: 25000,
    type: 'debit',
    category: 'Transfer',
    merchant: 'Internal Transfer',
    accountId: 'ACC-001',
    status: 'completed',
  },
  {
    id: 'TXN-007',
    date: '2026-03-08',
    description: 'Shopping - Nike Store',
    amount: 18500,
    type: 'debit',
    category: 'Shopping',
    merchant: 'Nike',
    accountId: 'ACC-001',
    cardId: 'CRD-002',
    status: 'completed',
  },
  {
    id: 'TXN-008',
    date: '2026-03-07',
    description: 'Insurance Premium - EFU',
    amount: 8500,
    type: 'debit',
    category: 'Insurance',
    merchant: 'EFU Life',
    accountId: 'ACC-002',
    status: 'completed',
  },
];

// Bill payments
export const billPayments: BillPayment[] = [
  {
    id: 'BILL-001',
    billerName: 'LESCO - Electricity',
    billerType: 'utility',
    amount: 4500,
    dueDate: '2026-03-20',
    status: 'pending',
  },
  {
    id: 'BILL-002',
    billerName: 'SSGC - Gas',
    billerType: 'utility',
    amount: 3200,
    dueDate: '2026-03-25',
    status: 'pending',
  },
  {
    id: 'BILL-003',
    billerName: 'PTCL - Telephone',
    billerType: 'telecom',
    amount: 1800,
    dueDate: '2026-03-18',
    status: 'paid',
    lastPaidDate: '2026-03-10',
  },
  {
    id: 'BILL-004',
    billerName: 'EFU Life Insurance',
    billerType: 'insurance',
    amount: 8500,
    dueDate: '2026-03-15',
    status: 'paid',
    lastPaidDate: '2026-03-07',
  },
];

// Banking products
export const bankingProducts: BankingProduct[] = [
  {
    id: 'PRD-001',
    name: 'Smart Savings Account',
    description: 'High-interest savings account with automated savings features',
    type: 'account',
    icon: 'piggy-bank',
    features: ['5.5% Annual Interest', 'Free Online Banking', 'Zero Minimum Balance', 'ATM Access'],
    minAmount: 0,
  },
  {
    id: 'PRD-002',
    name: 'Premium Current Account',
    description: 'Business-friendly current account with unlimited transactions',
    type: 'account',
    icon: 'briefcase',
    features: ['Unlimited Transactions', 'Free Cheque Book', 'Overdraft Facility', 'Priority Support'],
    minAmount: 100000,
  },
  {
    id: 'PRD-003',
    name: 'FineEdge Visa Platinum',
    description: 'Premium debit card with exclusive rewards and benefits',
    type: 'card',
    icon: 'credit-card',
    features: ['5% Cashback', 'Free Airport Lounge', 'Travel Insurance', 'No Foreign Transaction Fee'],
    annualFee: 5000,
  },
  {
    id: 'PRD-004',
    name: 'Personal Finance Loan',
    description: 'Quick personal loans for any need at competitive rates',
    type: 'loan',
    icon: 'banknote',
    features: ['Up to PKR 5 Million', 'Quick Approval', 'Flexible Tenure', 'Competitive Rate'],
    minAmount: 50000,
    maxAmount: 5000000,
    interestRate: 12.5,
  },
  {
    id: 'PRD-005',
    name: 'Gold Investment Scheme',
    description: 'Invest in gold with flexible monthly installments',
    type: 'investment',
    icon: 'trending-up',
    features: ['Start from PKR 5,000', 'Physical Gold Delivery', 'Digital Gold Wallet', 'Tax Benefits'],
    minAmount: 5000,
  },
  {
    id: 'PRD-006',
    name: 'Health Insurance Plan',
    description: 'Comprehensive health coverage for you and your family',
    type: 'insurance',
    icon: 'heart',
    features: ['Up to PKR 5 Million Coverage', 'Cashless Hospitalization', 'Pre & Post Hospitalization', 'Family Coverage'],
    minAmount: 15000,
  },
  {
    id: 'PRD-007',
    name: 'Fixed Deposit Certificate',
    description: 'Secure your funds with guaranteed returns',
    type: 'investment',
    icon: 'landmark',
    features: ['Up to 14% Interest', 'Flexible Tenure', 'Loan Against FD', 'Auto Renewal'],
    minAmount: 50000,
    interestRate: 14,
  },
  {
    id: 'PRD-008',
    name: 'FineEdge Credit Card',
    description: 'Flexible credit card with rewards and installment options',
    type: 'card',
    icon: 'wallet',
    features: ['Up to 50 Days Credit', 'Easy Installments', 'Reward Points', 'Contactless Payment'],
    annualFee: 3500,
  },
];

// Branch locations
export const branches: Branch[] = [
  {
    id: 'BRN-001',
    name: 'Main Branch - Lahore',
    address: '123 Mall Road, Lahore',
    city: 'Lahore',
    phone: '+92 42 111 111 111',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    isAtmAvailable: true,
  },
  {
    id: 'BRN-002',
    name: 'Johar Town Branch',
    address: '45 Johar Town, Lahore',
    city: 'Lahore',
    phone: '+92 42 111 222 222',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    isAtmAvailable: true,
  },
  {
    id: 'BRN-003',
    name: 'Gulberg Branch',
    address: '78 Gulberg II, Lahore',
    city: 'Lahore',
    phone: '+92 42 111 333 333',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    isAtmAvailable: true,
  },
  {
    id: 'BRN-004',
    name: 'Islamabad Branch',
    address: '56 Blue Area, Islamabad',
    city: 'Islamabad',
    phone: '+92 51 111 444 444',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    isAtmAvailable: true,
  },
  {
    id: 'BRN-005',
    name: 'Karachi Branch',
    address: '123 I.I. Chundrigar Road, Karachi',
    city: 'Karachi',
    phone: '+92 21 111 555 555',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM',
    isAtmAvailable: true,
  },
];

// Transfer recipients
export const transferRecipients = [
  {
    id: 'RCP-001',
    name: 'Ali Khan',
    accountNumber: 'PK12FINE9876543210001',
    bank: 'FineEdge',
    isFavorite: true,
  },
  {
    id: 'RCP-002',
    name: 'Sara Ahmed',
    accountNumber: 'PK12FINE9876543210002',
    bank: 'UBL',
    isFavorite: true,
  },
  {
    id: 'RCP-003',
    name: 'Imran Hussain',
    accountNumber: 'PK12FINE9876543210003',
    bank: 'HBL',
    isFavorite: false,
  },
  {
    id: 'RCP-004',
    name: 'Family Savings',
    accountNumber: 'PK12FINE9876543210004',
    bank: 'FineEdge',
    isFavorite: true,
  },
];

// Currency formatter for PKR
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Date formatter
export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

// Account type labels
export const accountTypeLabels: Record<string, string> = {
  'savings': 'Savings Account',
  'current': 'Current Account',
  'fixed-deposit': 'Fixed Deposit',
  'salary': 'Salary Account',
};

// Card brand labels
export const cardBrandLabels: Record<string, string> = {
  'visa': 'Visa',
  'mastercard': 'Mastercard',
  'unionpay': 'UnionPay',
};
