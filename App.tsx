import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  TrendingUp, 
  DollarSign,
  PieChart
} from 'lucide-react';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { SummaryCard } from './components/SummaryCard';
import { BudgetMonitor } from './components/BudgetMonitor';
import { Analytics } from './components/Analytics';
import { AIAdvisor } from './components/AIAdvisor';
import { Expense, ExpenseCategory } from './types';
import { 
  DEFAULT_BUDGET_LIMIT, 
  MOCK_EXPENSES_KEY, 
  BUDGET_KEY, 
  CURRENCY_SYMBOL 
} from './constants';

const App: React.FC = () => {
  // Module 6: Data Storage (using localStorage for React equivalent of SQLite persistence)
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgetLimit, setBudgetLimit] = useState<number>(DEFAULT_BUDGET_LIMIT);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'analytics'>('dashboard');

  // Load data on mount
  useEffect(() => {
    const storedExpenses = localStorage.getItem(MOCK_EXPENSES_KEY);
    const storedBudget = localStorage.getItem(BUDGET_KEY);

    if (storedExpenses) {
      try {
        setExpenses(JSON.parse(storedExpenses));
      } catch (e) {
        console.error("Failed to parse expenses", e);
      }
    }

    if (storedBudget) {
      setBudgetLimit(parseFloat(storedBudget));
    }
  }, []);

  // Save data on change
  useEffect(() => {
    localStorage.setItem(MOCK_EXPENSES_KEY, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(BUDGET_KEY, budgetLimit.toString());
  }, [budgetLimit]);

  // Module 2: Expense Entry Logic
  const addExpense = (amount: number, category: ExpenseCategory, description: string) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      amount,
      category,
      description,
      date: new Date().toISOString(),
    };
    // Prepend to list for "History" module
    setExpenses(prev => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Module 5: Total Expense Calculation
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  
  // Calculate category with highest spend for summary
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);
  
  const topCategory = (Object.entries(categoryTotals) as [string, number][]).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-10">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Expenses Genie</h1>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
             <button onClick={() => setActiveTab('dashboard')} className={`${activeTab === 'dashboard' ? 'text-indigo-600' : 'hover:text-indigo-600'}`}>Dashboard</button>
             <button onClick={() => setActiveTab('history')} className={`${activeTab === 'history' ? 'text-indigo-600' : 'hover:text-indigo-600'}`}>History</button>
             <button onClick={() => setActiveTab('analytics')} className={`${activeTab === 'analytics' ? 'text-indigo-600' : 'hover:text-indigo-600'}`}>Analytics</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Module 5 & 8: High level summaries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard 
            title="Total Expenses"
            value={`${CURRENCY_SYMBOL}${totalExpenses.toFixed(2)}`}
            icon={DollarSign}
            colorClass="bg-indigo-500"
            subtext={`${expenses.length} transactions`}
          />
          <SummaryCard 
            title="Remaining Budget"
            value={`${CURRENCY_SYMBOL}${(budgetLimit - totalExpenses).toFixed(2)}`}
            icon={Wallet}
            colorClass={totalExpenses > budgetLimit ? "bg-red-500" : "bg-emerald-500"}
            subtext={`Budget: ${CURRENCY_SYMBOL}${budgetLimit}`}
          />
          <SummaryCard 
            title="Top Spending"
            value={topCategory ? topCategory[0] : 'N/A'}
            icon={TrendingUp}
            colorClass="bg-orange-500"
            subtext={topCategory ? `${CURRENCY_SYMBOL}${topCategory[1].toFixed(2)}` : 'No data'}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Form and Budget */}
          <div className="lg:col-span-1 space-y-8">
            <ExpenseForm onAddExpense={addExpense} />
            <BudgetMonitor 
              currentSpend={totalExpenses} 
              budgetLimit={budgetLimit} 
              onUpdateBudget={setBudgetLimit}
            />
             {/* Bonus Module: Gemini AI */}
            <AIAdvisor expenses={expenses} budgetLimit={budgetLimit} />
          </div>

          {/* Right Column: Dynamic Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Conditional Rendering based on simplified Tab Logic for mobile/desktop hybrid */}
            
            {(activeTab === 'dashboard' || activeTab === 'analytics') && (
               <Analytics expenses={expenses} />
            )}

            {(activeTab === 'dashboard' || activeTab === 'history') && (
              <ExpenseList expenses={expenses} onDelete={deleteExpense} />
            )}
          </div>
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:hidden z-50">
        <div className="flex justify-around items-center h-16">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')} 
            className={`flex flex-col items-center gap-1 ${activeTab === 'history' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <Wallet className="w-6 h-6" />
            <span className="text-[10px] font-medium">History</span>
          </button>
          <button 
            onClick={() => setActiveTab('analytics')} 
            className={`flex flex-col items-center gap-1 ${activeTab === 'analytics' ? 'text-indigo-600' : 'text-slate-400'}`}
          >
            <PieChart className="w-6 h-6" />
            <span className="text-[10px] font-medium">Analytics</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;