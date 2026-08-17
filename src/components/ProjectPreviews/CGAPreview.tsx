import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';

export const CGAPreview: React.FC = () => {
  const [mobileTab, setMobileTab] = useState<'DISCOVER' | 'ANALYZE' | 'PROGRESS'>('DISCOVER');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 items-center justify-between font-sans shadow-sm">
      {/* Left Info & Control */}
      <div className="flex-1 space-y-3 text-left">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-100 text-sky-700 border border-sky-200">
            <Smartphone className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">CGA Mobile Interactive Screen</span>
        </div>
        <p className="text-xs text-slate-600 font-normal">
          Vertical storytelling app layout with skill gap analytics, custom roadmap generator, and preparation scoring.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={(e) => { e.stopPropagation(); setMobileTab('DISCOVER'); }}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl border transition-all ${
              mobileTab === 'DISCOVER' ? 'bg-sky-100 border-sky-300 text-sky-800 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            01. Discover Track
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setMobileTab('ANALYZE'); }}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl border transition-all ${
              mobileTab === 'ANALYZE' ? 'bg-indigo-100 border-indigo-300 text-indigo-800 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            02. Skill Gap
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setMobileTab('PROGRESS'); }}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl border transition-all ${
              mobileTab === 'PROGRESS' ? 'bg-emerald-100 border-emerald-300 text-emerald-800 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            03. Prep Radar
          </button>
        </div>
      </div>

      {/* Right Smartphone Screen Mockup */}
      <div className="w-56 shrink-0 rounded-3xl bg-white border-4 border-slate-300 shadow-xl p-3.5 flex flex-col gap-2 relative overflow-hidden">
        {/* Top Phone Notch */}
        <div className="w-16 h-2 bg-slate-200 rounded-full mx-auto mb-1" />

        {mobileTab === 'DISCOVER' && (
          <div className="space-y-2 text-left">
            <div className="text-[10px] font-mono text-sky-700 font-bold">RECOMMENDED TRACK</div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-900">AI Systems Developer</div>
              <div className="text-[9px] text-slate-500 mt-0.5">Focus: PyTorch, MLOps & Java API</div>
              <div className="mt-2.5 w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-sky-500 to-indigo-600" />
              </div>
            </div>
          </div>
        )}

        {mobileTab === 'ANALYZE' && (
          <div className="space-y-2 text-left">
            <div className="text-[10px] font-mono text-indigo-700 font-bold">SKILL GAP ANALYSIS</div>
            <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-slate-700">
                <span>Core Java & OOP</span>
                <span className="text-emerald-700 font-bold">92%</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-700">
                <span>System Design</span>
                <span className="text-sky-700 font-bold">78%</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-700">
                <span>Deep Learning</span>
                <span className="text-indigo-700 font-bold">85%</span>
              </div>
            </div>
          </div>
        )}

        {mobileTab === 'PROGRESS' && (
          <div className="space-y-2 text-left">
            <div className="text-[10px] font-mono text-emerald-700 font-bold">PLACEMENT READINESS</div>
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-xl font-extrabold font-mono text-emerald-700">88.5%</div>
              <div className="text-[9px] text-emerald-800 font-medium">Ready for Interview Rounds</div>
            </div>
          </div>
        )}

        {/* Bottom Phone Bar */}
        <div className="w-20 h-1 bg-slate-300 rounded-full mx-auto mt-2" />
      </div>
    </div>
  );
};
