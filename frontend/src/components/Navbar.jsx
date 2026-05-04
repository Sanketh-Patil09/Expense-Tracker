import React, { useContext } from 'react';
import { Menu, Bell } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useContext(AuthContext);

  return (
    <header className="h-20 bg-[#09090b]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-30">
      
      {/* Mobile Left */}
      <div className="flex items-center gap-4 md:hidden">
        <button 
          onClick={toggleSidebar}
          className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Lumina Logo" className="w-8 h-8 object-cover rounded-lg" />
        </div>
      </div>

      {/* Desktop Left (Search placeholder) */}
      <div className="hidden md:flex items-center text-zinc-500 text-sm">
        <span className="bg-zinc-900 border border-white/5 px-3 py-1.5 rounded-lg">⌘K to search</span>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        <button className="text-zinc-400 hover:text-zinc-100 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-violet-500 rounded-full shadow-[0_0_5px_rgba(139,92,246,0.8)]"></span>
        </button>
        
        <div className="h-6 w-px bg-white/10"></div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{user?.name || 'User'}</p>
            <p className="text-xs text-zinc-500">Pro Plan</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/20">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
