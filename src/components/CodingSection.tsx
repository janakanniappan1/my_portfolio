import React from 'react';
import { Award, Terminal, Flame } from 'lucide-react';

export const CodingSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card p-4 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-white via-indigo-50/50 to-sky-50/50 relative overflow-hidden shadow-xl shadow-slate-200/40">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none hidden sm:block">
            <Terminal className="w-64 h-64 text-indigo-600" />
          </div>

          {/* 2-Column Side-by-Side Grid Across All Viewports (Identical to Desktop) */}
          <div className="relative z-10 grid grid-cols-12 gap-3.5 sm:gap-8 items-center">
            
            {/* Left Info Column */}
            <div className="col-span-7 space-y-2.5 sm:space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 text-[9px] sm:text-xs font-mono font-bold">
                <Flame className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-amber-500 shrink-0" />
                <span className="truncate">PROBLEM SOLVING & ALGORITHMS</span>
              </div>

              <h2 className="text-base sm:text-3xl lg:text-4xl font-extrabold text-slate-950 font-display tracking-tight leading-tight">
                ALWAYS LEARNING.
              </h2>

              <p className="text-slate-700 text-xs sm:text-sm lg:text-base font-normal leading-relaxed">
                Dedicated to sharpening core logic, memory management, and data structure efficiency through daily coding practice and competitive programming challenges.
              </p>

              {/* 3 Badges Row (Side-by-Side Across All Viewports) */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3 pt-1 sm:pt-2">
                <div className="p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
                  <div className="text-[8px] sm:text-xs font-mono font-bold text-slate-500 uppercase truncate">Java Badge</div>
                  <div className="text-[10px] sm:text-sm font-extrabold text-sky-800 font-sans mt-0.5 sm:mt-1 truncate">Silver Certified</div>
                </div>

                <div className="p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
                  <div className="text-[8px] sm:text-xs font-mono font-bold text-slate-500 uppercase truncate">Python Badge</div>
                  <div className="text-[10px] sm:text-sm font-extrabold text-indigo-800 font-sans mt-0.5 sm:mt-1 truncate">Silver Certified</div>
                </div>

                <div className="p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200 text-center shadow-sm">
                  <div className="text-[8px] sm:text-xs font-mono font-bold text-slate-500 uppercase truncate">C Language</div>
                  <div className="text-[10px] sm:text-sm font-extrabold text-emerald-800 font-sans mt-0.5 sm:mt-1 truncate">Silver Certified</div>
                </div>
              </div>
            </div>

            {/* Right Badge Graphic Column (Identical to Desktop) */}
            <div className="col-span-5 flex justify-center">
              <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-indigo-200 shadow-lg sm:shadow-2xl text-center space-y-2 sm:space-y-3.5 w-full max-w-xs">
                <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-amber-400 to-indigo-600 mx-auto flex items-center justify-center text-white font-bold text-base sm:text-xl shadow-md sm:shadow-lg shadow-amber-500/20">
                  <Award className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
                </div>
                <h4 className="text-xs sm:text-base font-bold text-slate-950 font-display truncate">HackerRank Silver</h4>
                <p className="text-[10px] sm:text-xs text-slate-600 leading-relaxed">Verified core language skills across Java, Python & C.</p>
                <div className="pt-1">
                  <span className="text-[8px] sm:text-[10px] font-mono font-bold text-indigo-800 px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-indigo-50 border border-indigo-200">
                    Official Certification
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
