import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Expense, ExpenseCategory } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface AnalyticsProps {
  expenses: Expense[];
}

export const Analytics: React.FC<AnalyticsProps> = ({ expenses }) => {
  // Aggregate data for Pie Chart
  const dataMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = (Object.entries(dataMap) as [string, number][]).map(([name, value]) => ({
    name,
    value,
  })).filter(item => item.value > 0);

  // Simple daily aggregation for Bar Chart (Last 7 days logic could be here, keeping it simple for now)
  const last5Expenses = expenses.slice(0, 5).reverse().map((e, idx) => ({
    name: `Tx ${idx + 1}`,
    amount: e.amount,
  }));

  if (pieData.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center h-80">
        <p className="text-slate-400">Add expenses to view analytics</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Spending Analysis</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Breakdown */}
        <div className="h-64 w-full">
          <h4 className="text-sm font-medium text-slate-500 mb-4 text-center">By Category</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={CATEGORY_COLORS[entry.name as ExpenseCategory] || '#8884d8'} 
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Amounts Visualization */}
        <div className="h-64 w-full">
           <h4 className="text-sm font-medium text-slate-500 mb-4 text-center">Recent Transactions Size</h4>
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={last5Expenses}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" hide />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#6366f1" radius={[4, 4, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};