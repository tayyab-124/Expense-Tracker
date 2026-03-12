export enum ExpenseCategory {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  SHOPPING = 'Shopping',
  BILLS = 'Bills',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  OTHER = 'Other'
}

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: string; // ISO String
}

export interface Budget {
  limit: number;
  currency: string;
}

export interface ExpenseSummary {
  total: number;
  byCategory: Record<string, number>;
}
