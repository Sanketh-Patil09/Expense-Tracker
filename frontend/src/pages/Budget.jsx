import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Target, AlertCircle, Plus } from 'lucide-react';

const CATEGORIES = [
  'Housing', 'Transportation', 'Food', 'Utilities', 
  'Insurance', 'Medical', 'Saving & Investing', 'Personal Spending', 
  'Entertainment', 'Miscellaneous'
];

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState({});
  const [loading, setLoading] = useState(true);
  
  const currentMonth = new Date().toISOString().substring(0, 7);
  
  const [formData, setFormData] = useState({
    category: CATEGORIES[0],
    limit: '',
    month: currentMonth
  });

  const fetchData = async () => {
    try {
      const budgetRes = await api.get(`/budgets?month=${currentMonth}`);
      setBudgets(budgetRes.data);

      const transRes = await api.get('/transactions');
      const currentMonthExpenses = {};
      
      transRes.data.forEach(t => {
        if (t.type === 'expense' && t.date.startsWith(currentMonth)) {
          currentMonthExpenses[t.category] = (currentMonthExpenses[t.category] || 0) + t.amount;
        }
      });
      setExpenses(currentMonthExpenses);

    } catch (error) {
      console.error('Error fetching budget data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/budgets', formData);
      setFormData({ ...formData, limit: '' });
      fetchData();
    } catch (error) {
      console.error('Error setting budget:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="w-8 h-8 border-t-2 border-violet-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Budget Planner</h1>
        <p className="text-zinc-400 mt-1">Set limits and monitor your spending for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}.</p>
      </div>

      <div className="lumina-card overflow-hidden">
        {/* Set Budget Form Area */}
        <div className="p-6 sm:p-8 border-b border-white/5 bg-zinc-900/80">
          <h2 className="text-lg font-bold text-white flex items-center gap-3 mb-6">
            <div className="p-2 bg-violet-500/20 text-violet-400 rounded-lg">
              <Target size={20} />
            </div>
            Create New Rule
          </h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-5 items-end">
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Category</label>
              <div className="relative">
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="lumina-input appearance-none cursor-pointer"
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-zinc-900 text-white">{cat}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                  <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Monthly Limit</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-medium">$</span>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  value={formData.limit}
                  onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                  className="lumina-input pl-9"
                  placeholder="0.00"
                />
              </div>
            </div>
            
            <button type="submit" className="lumina-btn-primary w-full sm:w-auto px-8 flex items-center justify-center gap-2">
              <Plus size={18} />
              <span>Save</span>
            </button>
          </form>
        </div>

        {/* Budgets List Area */}
        <div className="p-6 sm:p-8">
          <h3 className="text-sm font-semibold text-zinc-500 mb-6 uppercase tracking-widest">Active Budgets</h3>
          
          <div className="space-y-8">
            {budgets.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl">
                <p className="text-zinc-500">No active budgets found. Create a rule above to start tracking!</p>
              </div>
            ) : (
              budgets.map(budget => {
                const spent = expenses[budget.category] || 0;
                const limit = budget.limit;
                const percentage = Math.min((spent / limit) * 100, 100);
                const isNearLimit = percentage >= 80 && percentage < 100;
                const isExceeded = percentage >= 100;

                let progressColor = 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]';
                if (isExceeded) progressColor = 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]';
                else if (isNearLimit) progressColor = 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]';

                return (
                  <div key={budget._id} className="relative group">
                    <div className="flex justify-between items-end mb-3">
                      <div>
                        <h4 className="font-bold text-white text-lg">{budget.category}</h4>
                        <div className="text-sm text-zinc-400 mt-1">
                          <span className="text-white font-medium">${spent.toFixed(2)}</span> spent out of <span className="text-zinc-500">${limit.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-2xl font-black tracking-tight ${isExceeded ? 'text-rose-400' : isNearLimit ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="h-3 w-full bg-zinc-800/50 rounded-full overflow-hidden border border-black/20 shadow-inner">
                      <div 
                        className={`h-full ${progressColor} transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>

                    {(isNearLimit || isExceeded) && (
                      <div className={`mt-3 flex items-center gap-2 text-sm font-medium ${isExceeded ? 'text-rose-400' : 'text-amber-400'} animate-pulse`}>
                        <AlertCircle size={16} />
                        {isExceeded ? 'Warning: Budget limit exceeded!' : 'Caution: Approaching budget limit.'}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;
