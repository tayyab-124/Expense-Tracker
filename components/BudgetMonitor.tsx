import React, { useState } from 'react';
import { Target, AlertTriangle, CheckCircle, Edit2, Save, X } from 'lucide-react';
import { CURRENCY_SYMBOL } from '../constants';

interface BudgetMonitorProps {
  currentSpend: number;
  budgetLimit: number;
  onUpdateBudget: (newLimit: number) => void;
}

export const BudgetMonitor: React.FC<BudgetMonitorProps> = ({ currentSpend, budgetLimit, onUpdateBudget }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newLimit, setNewLimit] = useState(budgetLimit.toString());

  const percentage = Math.min((currentSpend / budgetLimit) * 100, 100);
  const isOverBudget = currentSpend > budgetLimit;
  const remaining = budgetLimit - currentSpend;

  const handleSave = () => {
    const val = parseFloat(newLimit);
    if (!isNaN(val) && val > 0) {
      onUpdateBudget(val);
      setIsEditing(false);
    }
  };

  const getColor = () => {
    if (isOverBudget) return 'bg-red-500';
    if (percentage > 80) return 'bg-orange-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" />
            Monthly Budget
          </h3>
          <p className="text-sm text-slate-500">Monitor your spending limits</p>
        </div>
        
        {!isEditing ? (
            <button 
                onClick={() => setIsEditing(true)}
                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
            >
                <Edit2 className="w-4 h-4" />
            </button>
        ) : (
            <div className="flex items-center gap-1">
                <input 
                    type="number" 
                    value={newLimit}
                    onChange={(e) => setNewLimit(e.target.value)}
                    className="w-24 px-2 py-1 border border-slate-300 rounded text-sm"
                    autoFocus
                />
                <button onClick={handleSave} className="p-1 text-green-600 hover:bg-green-50 rounded"><Save className="w-4 h-4" /></button>
                <button onClick={() => setIsEditing(false)} className="p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-4 h-4" /></button>
            </div>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-end mb-2">
          <span className="text-2xl font-bold text-slate-800">
            {CURRENCY_SYMBOL}{currentSpend.toFixed(2)}
          </span>
          <span className="text-sm font-medium text-slate-500">
            of {CURRENCY_SYMBOL}{budgetLimit.toFixed(0)}
          </span>
        </div>
        
        <div className="w-full bg-slate-100 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${getColor()}`} 
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className={`p-3 rounded-lg flex items-center gap-3 ${isOverBudget ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
        {isOverBudget ? (
          <>
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">You have exceeded your budget by {CURRENCY_SYMBOL}{Math.abs(remaining).toFixed(2)}!</p>
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">You have {CURRENCY_SYMBOL}{remaining.toFixed(2)} remaining.</p>
          </>
        )}
      </div>
    </div>
  );
};
