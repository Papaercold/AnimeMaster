import React, { ReactNode } from 'react';
import { LayoutGrid, Search, Library, Sparkles, Database, WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils';


import logoImage from '../assets/retro-logo.png'; 

interface SidebarProps { 
  activeView: string;
  setView: (v: string) => void;
  dbStatus: 'connected' | 'disconnected';
  children?: ReactNode; 
}

export const Sidebar = ({ activeView, setView, dbStatus, children }: SidebarProps) => {
  const navItems = [
    { id: 'home', icon: LayoutGrid, label: 'Discover' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'library', icon: Library, label: 'My Library' },
    { id: "recommend", label: "Recommend", icon: Sparkles },
  ];

  return (
    <div className="w-20 lg:w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50">
    
      <div className="h-32 flex items-center justify-center border-b border-slate-800 bg-slate-950/30 overflow-hidden relative group">
        <img 
          src={logoImage} 
          alt="OtakuScope Logo" 

          className="h-28 w-auto object-contain transform -rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-all duration-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]"
        />
      </div>

      <nav className="flex-1 py-6 flex flex-col gap-2 px-3 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={cn(
              "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
              activeView === item.id 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className={cn("w-6 h-6", activeView === item.id ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
            <span className="hidden lg:block font-medium">{item.label}</span>
            {activeView === item.id && (
              <motion.div layoutId="nav-indicator" className="hidden lg:block absolute right-3 w-1.5 h-1.5 rounded-full bg-white" />
            )}
          </button>
        ))}
      </nav>

      {children}

      <div className="p-4 hidden lg:block mt-auto">
        <div className={cn(
          "rounded-xl p-3 text-xs border flex items-center gap-2 transition-colors",
          dbStatus === 'connected' 
            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
            : "bg-amber-500/10 border-amber-500/20 text-amber-400"
        )}>
          {dbStatus === 'connected' ? <Database size={14} /> : <WifiOff size={14} />}
          <span>
            {dbStatus === 'connected' ? 'Database Connected' : 'Local Mode'}
          </span>
        </div>
      </div>
    </div> 
  );
};