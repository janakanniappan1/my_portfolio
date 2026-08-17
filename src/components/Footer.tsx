import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Clock, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 sm:px-8 lg:px-12 border-t border-slate-200/90 bg-white/80 backdrop-blur-xl relative z-10 font-mono text-xs text-slate-600">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Brand Identity */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-extrabold text-slate-900 tracking-widest uppercase text-sm font-display">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            AI/ML • DEVELOPMENT • BUILDING
          </span>
        </div>

        {/* Center Links & Live Clock */}
        <div className="flex items-center gap-6">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-indigo-600 font-bold transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-slate-600 hover:text-indigo-600 font-bold transition-colors"
          >
            Email
          </a>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-indigo-700 text-[10px] font-bold shadow-sm">
            <Clock className="w-3 h-3 text-indigo-600 animate-pulse" />
            <span>{timeStr || 'LIVE'}</span>
          </div>
        </div>

        {/* Right Scroll to Top & Copyright */}
        <div className="flex items-center gap-4">
          <span className="text-slate-500 font-medium">Built with curiosity.</span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full glass-panel border border-slate-300 hover:border-indigo-500 hover:text-indigo-600 text-slate-700 shadow-sm transition-all hover:scale-105 active:scale-95"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="mt-8 text-center text-[10px] text-slate-400 font-medium">
        © 2026 {PERSONAL_INFO.name}. All rights reserved.
      </div>
    </footer>
  );
};
