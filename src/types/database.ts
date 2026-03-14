export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food & Beverage'
  | 'Transportation'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills & Utilities'
  | 'Health'
  | 'Education'
  | 'Investment'
  | 'Salary'
  | 'Freelance'
  | 'Gift'
  | 'Other';

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  date: string;
  notes: string | null;
  created_at?: string;
}

export type TransactionInsert = Omit<Transaction, 'id' | 'created_at'>;
export type TransactionUpdate = Partial<Omit<Transaction, 'id' | 'user_id'>>;

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  expensesByCategory: Record<string, number>;
  isCrisisMode: boolean;
}

export const CRISIS_THRESHOLD = 3_000_000; // Rp 3.000.000

export const EXPENSE_CATEGORIES: Category[] = [
  'Food & Beverage',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Health',
  'Education',
  'Other',
];

export const INCOME_CATEGORIES: Category[] = [
  'Salary',
  'Freelance',
  'Investment',
  'Gift',
  'Other',
];
