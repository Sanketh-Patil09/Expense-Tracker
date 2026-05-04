import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, LogOut, Plus } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = ({ onOpenModal, isOpen, onClose }) => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Transactions', icon: <Receipt size={20} />, path: '/transactions' },
    { name: 'Budget', icon: <PieChart size={20} />, path: '/budget' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`fixed md:sticky top-0 left-0 h-full w-72 bg-[#09090b] border-r border-white/10 flex flex-col transition-transform duration-300 z-50 shadow-2xl md:shadow-none ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        {/* Logo Area */}
        <div className="h-20 flex items-center px-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Lumina Logo" className="w-10 h-10 object-cover rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
            <h1 className="text-xl font-bold tracking-wide text-zinc-100">
              Lumina<span className="text-violet-500">.</span>
            </h1>
          </div>
        </div>
        
        {/* Main CTA */}
        <div className="px-6 py-6">
          <button 
            onClick={() => {
              if(isOpen) onClose();
              onOpenModal();
            }}
            className="w-full group relative flex items-center justify-center gap-2 py-3.5 bg-zinc-900 border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 text-zinc-200 rounded-xl transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-600/10 to-violet-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <div className="bg-violet-500 p-1 rounded-md text-white mr-1 shadow-[0_0_10px_rgba(139,92,246,0.5)]">
              <Plus size={16} strokeWidth={3} />
            </div>
            <span className="font-semibold text-sm tracking-wide">New Entry</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto no-scrollbar">
          <div className="px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 mt-2">Main Menu</div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => isOpen && onClose()}
              className={({ isActive }) =>
                isActive ? 'lumina-nav-active' : 'lumina-nav-item'
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Footer Area */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="lumina-nav-item w-full hover:bg-red-500/10 hover:text-red-400 group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
