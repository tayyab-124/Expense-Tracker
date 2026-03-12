import React from 'react';
import { Expense, ExpenseCategory } from '../types';
import { Trash2, Coffee, Bus, ShoppingBag, FileText, Film, Activity, HelpCircle } from 'lucide-react';
import { CATEGORY_COLORS } from '../constants';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const getCategoryIcon = (category: ExpenseCategory) => {
  switch (category) {
    case ExpenseCategory.FOOD: return Coffee;
    case ExpenseCategory.TRANSPORT: return Bus;
    case ExpenseCategory.SHOPPING: return ShoppingBag;
    case ExpenseCategory.BILLS: return FileText;
    case ExpenseCategory.ENTERTAINMENT: return Film;
    case ExpenseCategory.HEALTH: return Activity;
    default: return HelpCircle;
  }
};

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-medium text-slate-800">No expenses yet</h3>
        <p className="text-slate-500 mt-2">Start by adding your first expense above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h3 className="font-semibold text-slate-800">Recent Transactions</h3>
        <span className="text-xs text-slate-500 font-medium">{expenses.length} Records</span>
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        <ul className="divide-y divide-slate-100">
          {expenses.map((expense) => {
            const Icon = getCategoryIcon(expense.category);
            const color = CATEGORY_COLORS[expense.category];

            return (
              <li key={expense.id} className="p-4 hover:bg-slate-50 transition-colors group flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                    style={{ backgroundColor: color }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{expense.description}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{expense.category}</span>
                      <span>•</span>
                      <span>{new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="font-bold text-slate-800">
                    -${expense.amount.toFixed(2)}
                  </span>
                  <button 
                    onClick={() => onDelete(expense.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Delete entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
