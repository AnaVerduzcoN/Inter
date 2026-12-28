import React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { LogoMark } from './Icons';

interface MenuBarStripProps {
  onNavigate?: (id: string) => void;
}

export const MenuBarStrip: React.FC<MenuBarStripProps> = ({ onNavigate }) => {
  const menuItems = [
    { label: 'Backbone', id: 'red' },
    { label: 'PoPs & NAPs', id: 'red' },
    { label: 'IP Transit', id: 'servicios' },
    { label: 'Looking Glass', id: 'noc' },
    { label: 'Academy', id: 'empresa' },
    { label: 'NOC 24/7', id: 'noc' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="relative z-20 w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10 select-none text-xs"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Left: Intershock LogoMark + INTERSHOCK + items */}
        <div className="flex items-center gap-4 text-white/70">
          <LogoMark className="w-4 h-4 text-white flex-shrink-0" />
          <span className="font-semibold text-white tracking-wider">INTERSHOCK</span>
          <div className="flex items-center gap-3.5">
            {menuItems.map((item, index) => {
              const visibilityClass =
                index > 3
                  ? 'hidden md:inline'
                  : index > 2
                  ? 'hidden sm:inline'
                  : 'inline';
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigate?.(item.id)}
                  className={`${visibilityClass} hover:text-white transition-colors cursor-pointer text-xs`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Search + Live Status Indicator */}
        <div className="flex items-center gap-3 text-white/60">
          <div className="hidden sm:flex items-center gap-1.5 text-emerald-400 font-mono text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>18 Nodos Activos</span>
          </div>
          <span className="text-white/20 hidden sm:inline">|</span>
          <div className="flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 hover:text-white transition-colors cursor-pointer" />
            <span className="tracking-tight text-[11px]">Quintana Roo · NOC 24/7</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
