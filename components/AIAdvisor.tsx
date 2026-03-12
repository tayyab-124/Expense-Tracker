import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Expense } from '../types';
import { generateFinancialAdvice } from '../services/geminiService';

interface AIAdvisorProps {
  expenses: Expense[];
  budgetLimit: number;
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ expenses, budgetLimit }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await generateFinancialAdvice(expenses, budgetLimit);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-xl shadow-lg text-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          AI Financial Advisor
        </h3>
      </div>

      {!advice ? (
        <div className="text-center py-6">
          <p className="text-indigo-100 mb-4 text-sm">
            Get personalized insights and saving tips based on your spending patterns using Gemini AI.
          </p>
          <button
            onClick={handleGetAdvice}
            disabled={loading || expenses.length === 0}
            className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded-full hover:bg-indigo-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Analyze My Finances
          </button>
        </div>
      ) : (
        <div className="animate-in fade-in duration-500">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-sm leading-relaxed whitespace-pre-line border border-white/20 max-h-60 overflow-y-auto custom-scrollbar">
            {advice}
          </div>
          <button
            onClick={() => setAdvice(null)}
            className="mt-4 text-xs text-indigo-200 hover:text-white underline"
          >
            Clear Insight
          </button>
        </div>
      )}
    </div>
  );
};
