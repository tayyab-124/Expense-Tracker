import { ExpenseCategory } from './types';

export const DEFAULT_BUDGET_LIMIT = 2000;
export const CURRENCY_SYMBOL = '$';

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.FOOD]: '#FF8042',
  [ExpenseCategory.TRANSPORT]: '#0088FE',
  [ExpenseCategory.SHOPPING]: '#00C49F',
  [ExpenseCategory.BILLS]: '#FFBB28',
  [ExpenseCategory.ENTERTAINMENT]: '#8884d8',
  [ExpenseCategory.HEALTH]: '#ff6b6b',
  [ExpenseCategory.OTHER]: '#82ca9d',
};

export const MOCK_EXPENSES_KEY = 'expense_genie_data';
export const BUDGET_KEY = 'expense_genie_budget';
