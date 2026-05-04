import React, { useState } from 'react';
import { X, ArrowDownCircle, ArrowUpCircle, Camera, Mic } from 'lucide-react';
import api from '../services/api';

const CATEGORIES = [
  'Housing', 'Transportation', 'Food', 'Utilities', 
  'Insurance', 'Medical', 'Saving & Investing', 'Personal Spending', 
  'Entertainment', 'Miscellaneous'
];

const ExpenseFormModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: CATEGORIES[0],
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMockAI = (action) => {
    setAiLoading(true);
    // Simulate API delay for receipt scanning or voice processing
    setTimeout(() => {
      setFormData({
        type: 'expense',
        amount: action === 'receipt' ? '124.50' : '45.00',
        category: action === 'receipt' ? 'Food' : 'Transportation',
        date: new Date().toISOString().split('T')[0],
        notes: action === 'receipt' ? 'Mocked receipt extraction (Whole Foods)' : 'Mocked voice input (Uber ride)'
      });
      setAiLoading(false);
    }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/transactions', formData);
      setLoading(false);
      if (onSuccess) onSuccess();
      window.location.reload(); 
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex justify-center items-center p-4">
      <div className="lumina-card w-full max-w-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 duration-300 relative">
        
        {/* Loading Overlay for AI features */}
        {aiLoading && (
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm z-50 flex flex-col justify-center items-center">
            <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin mb-4"></div>
            <p className="text-violet-400 font-medium animate-pulse">Processing via AI...</p>
          </div>
        )}

        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-zinc-900/80">
          <h2 className="text-xl font-bold text-white tracking-wide">New Entry</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white bg-zinc-800/50 hover:bg-rose-500/20 p-2 rounded-full transition-all">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 bg-zinc-950/50">
          
          {/* Advanced AI Input Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleMockAI('receipt')}
              className="flex-1 py-2 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-violet-400 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Camera size={16} />
              Scan Receipt
            </button>
            <button
              type="button"
              onClick={() => handleMockAI('voice')}
              className="flex-1 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Mic size={16} />
              Voice Input
            </button>
          </div>

          {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-sm font-medium">{error}</div>}
          
          <div className="flex bg-zinc-900 p-1.5 rounded-xl border border-white/5">
            <button
              type="button"
              className={`flex-1 py-3 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                formData.type === 'expense' ? 'bg-zinc-800 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              onClick={() => setFormData({ ...formData, type: 'expense', category: CATEGORIES[0] })}
            >
              <ArrowDownCircle size={18} className={formData.type === 'expense' ? 'text-rose-400' : ''} />
              Expense
            </button>
            <button
              type="button"
              className={`flex-1 py-3 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
                formData.type === 'income' ? 'bg-zinc-800 text-white shadow-md' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              onClick={() => setFormData({ ...formData, type: 'income', category: 'Salary' })}
            >
              <ArrowUpCircle size={18} className={formData.type === 'income' ? 'text-emerald-400' : ''} />
              Income
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-medium text-lg">$</span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                className="lumina-input pl-10 text-xl font-bold"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Category</label>
              <div className="relative">
                {formData.type === 'expense' ? (
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="lumina-input appearance-none cursor-pointer"
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-zinc-900 text-white">{cat}</option>)}
                  </select>
                ) : (
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="lumina-input"
                    placeholder="e.g. Salary"
                  />
                )}
                {formData.type === 'expense' && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                    <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="lumina-input w-full"
                style={{ colorScheme: 'dark' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wider">Notes (Optional)</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="2"
              className="lumina-input resize-none"
              placeholder="What was this for?"
            ></textarea>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button
              type="submit"
              disabled={loading}
              className="lumina-btn-primary"
            >
              {loading ? 'Processing...' : 'Save Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseFormModal;
