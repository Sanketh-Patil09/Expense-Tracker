import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import api from '../services/api';

const COLORS = ['#10b981', '#8b5cf6', '#06b6d4', '#f43f5e', '#f59e0b', '#ec4899', '#84cc16', '#a855f7'];

const StatCard = ({ title, amount, icon, type }) => (
  <div className="lumina-card p-6 flex items-center gap-5 relative overflow-hidden group">
    {/* Subtle hover gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    
    <div className={`p-4 rounded-xl flex-shrink-0 z-10 ${
      type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
      type === 'expense' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
      'bg-violet-500/10 text-violet-400 border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
    }`}>
      {icon}
    </div>
    <div className="z-10">
      <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider">{title}</p>
      <h3 className="text-3xl font-bold text-white mt-1 tracking-tight">${parseFloat(amount).toFixed(2)}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState({
    balance: 0,
    totalIncome: 0,
    totalExpense: 0,
    pieChartData: [],
    lineChartData: [],
    insights: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/dashboard');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-t-2 border-violet-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-2 border-emerald-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
          <p className="text-zinc-400 mt-1">Here is what's happening with your finances.</p>
        </div>
      </div>

      {data.insights && (
        <div className="lumina-card p-5 bg-gradient-to-r from-violet-900/40 to-transparent border-violet-500/30 flex items-start gap-4 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
          <div className="text-violet-400 mt-0.5 animate-pulse">✨</div>
          <div>
            <h4 className="text-sm font-bold text-violet-300 uppercase tracking-wider">AI Insight</h4>
            <p className="text-zinc-300 mt-1">{data.insights}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Balance" amount={data.balance} icon={<Wallet size={28} />} type="balance" />
        <StatCard title="Total Income" amount={data.totalIncome} icon={<TrendingUp size={28} />} type="income" />
        <StatCard title="Total Expenses" amount={data.totalExpense} icon={<TrendingDown size={28} />} type="expense" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lumina-card p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-6 tracking-wide">Cash Flow Trend</h3>
          <div className="h-80">
            {data.lineChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.lineChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} dx={-10} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', color: '#f4f4f5', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#f4f4f5' }}
                  />
                  <Line type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#18181b'}} activeDot={{r: 6, strokeWidth: 0, fill: '#10b981'}} />
                  <Line type="monotone" dataKey="expense" name="Expense" stroke="#ef4444" strokeWidth={3} dot={{r: 4, strokeWidth: 2, fill: '#18181b'}} activeDot={{r: 6, strokeWidth: 0, fill: '#ef4444'}} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-500">No timeline data available</div>
            )}
          </div>
        </div>

        <div className="lumina-card p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6 tracking-wide">Expense Breakdown</h3>
          <div className="flex-1 min-h-[250px] relative">
            {data.pieChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `$${value}`}
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', color: '#f4f4f5' }}
                    itemStyle={{ color: '#f4f4f5' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-500">No category data available</div>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {data.pieChartData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 text-xs font-medium text-zinc-400 bg-zinc-800/50 px-2 py-1 rounded-md">
                <span className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
