import React, { useState, useEffect } from 'react';
import { Trash2, Search, Filter, Receipt } from 'lucide-react';
import api from '../services/api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const fetchTransactions = async () => {
    try {
      const response = await api.get('/transactions');
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await api.delete(`/transactions/${id}`);
        setTransactions(transactions.filter(t => t._id !== id));
      } catch (error) {
        console.error('Error deleting transaction:', error);
      }
    }
  };

  const filteredTransactions = transactions.filter(t => {
    const categoryMatch = t.category ? t.category.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const notesMatch = t.notes ? t.notes.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const matchesSearch = categoryMatch || notesMatch;
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Transactions</h1>
          <p className="text-zinc-400 mt-1">Manage and view your financial history.</p>
        </div>
      </div>

      <div className="lumina-card overflow-hidden">
        <div className="p-5 border-b border-white/5 bg-zinc-900/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by category or notes..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all text-sm text-zinc-100 placeholder-zinc-600"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Filter size={18} className="text-zinc-500 hidden sm:block" />
            <div className="relative w-full sm:w-auto">
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full sm:w-40 appearance-none pl-4 pr-10 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-200 outline-none focus:border-violet-500 cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          {loading ? (
            <div className="p-12 flex justify-center">
              <div className="w-8 h-8 border-t-2 border-violet-500 rounded-full animate-spin"></div>
            </div>
          ) : filteredTransactions.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#121214] text-zinc-500 text-xs uppercase tracking-widest border-b border-white/5">
                  <th className="p-5 font-semibold">Date</th>
                  <th className="p-5 font-semibold">Category</th>
                  <th className="p-5 font-semibold">Notes</th>
                  <th className="p-5 font-semibold text-right">Amount</th>
                  <th className="p-5 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredTransactions.map(transaction => (
                  <tr key={transaction._id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="p-5 text-zinc-400 font-medium whitespace-nowrap">
                      {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                    </td>
                    <td className="p-5">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="p-5 text-zinc-500 max-w-[250px] truncate">
                      {transaction.notes || <span className="opacity-50 italic">No notes</span>}
                    </td>
                    <td className={`p-5 text-right font-bold tracking-wide whitespace-nowrap ${transaction.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </td>
                    <td className="p-5 text-center">
                      <button 
                        onClick={() => handleDelete(transaction._id)}
                        className="text-zinc-600 hover:text-rose-400 hover:bg-rose-500/10 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete transaction"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-16 text-center">
              <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-600">
                <Receipt size={24} />
              </div>
              <h3 className="text-lg font-medium text-zinc-300 mb-1">No transactions found</h3>
              <p className="text-zinc-500 text-sm">Try adjusting your search filters or add a new entry.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
