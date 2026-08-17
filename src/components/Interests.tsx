import React, { useState } from 'react';
import { Camera, Headphones, Gamepad2, Code2, Sparkles, Sliders } from 'lucide-react';

export const Interests: React.FC = () => {
  const [apertureSize, setApertureSize] = useState(50);
  const [isPlayingMusic, setIsPlayingMusic] = useState(true);
  const [targetHit, setTargetHit] = useState(false);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  return (
    <section id="interests" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-sky-500/30 text-sky-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-sky-50/80">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>PERSONAL DIMENSIONS</span>
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            BEYOND CODE
          </h2>
          <p className="text-slate-700 text-xs sm:text-base font-normal mt-2 max-w-lg leading-relaxed">
            Interests that inspire creativity, focus, tactical awareness, and problem-solving rhythm.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 via-sky-500 to-purple-600 rounded-full mt-4" />
        </div>

        {/* 4 Interactive Feature Cards (2x2 Grid Across All Viewports) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          
          {/* 1. Photography (Aperture lens slider) */}
          <div className="glass-card p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 flex flex-col justify-between space-y-3 sm:space-y-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                  <Camera className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-lg font-bold text-slate-950 font-display truncate">Photography</h3>
                  <span className="text-[9px] sm:text-xs text-sky-800 font-mono font-bold truncate block">Visual Framing</span>
                </div>
              </div>

              <p className="text-[10px] sm:text-sm text-slate-600 font-normal leading-relaxed">
                Capturing perspective, contrast, and depth in natural landscapes and architecture.
              </p>
            </div>

            {/* Interactive Aperture Wheel */}
            <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center gap-2.5 sm:gap-3.5 shadow-inner">
              <div className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-indigo-300 flex items-center justify-center overflow-hidden bg-white shadow-sm">
                <div
                  className="rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 transition-all duration-300 shadow-inner"
                  style={{ width: `${apertureSize}%`, height: `${apertureSize}%` }}
                />
              </div>
              <div className="w-full flex items-center gap-2 sm:gap-3">
                <Sliders className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="range"
                  min="20"
                  max="90"
                  value={apertureSize}
                  onChange={(e) => setApertureSize(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
                <span className="text-[9px] sm:text-xs font-mono font-bold text-indigo-700 shrink-0">
                  f/{(100 / apertureSize).toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Music & Sound (Soundwave generator) */}
          <div className="glass-card p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 flex flex-col justify-between space-y-3 sm:space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
                    <Headphones className="w-4 h-4 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-lg font-bold text-slate-950 font-display truncate">Music & Sound</h3>
                    <span className="text-[9px] sm:text-xs text-sky-800 font-mono font-bold truncate block">Focus Rhythm</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                  className="px-2 sm:px-3 py-1 rounded-full text-[8px] sm:text-[10px] font-mono font-bold border border-slate-300 hover:bg-white text-slate-700 transition-colors shrink-0"
                >
                  {isPlayingMusic ? 'Pause Waves' : 'Play Waves'}
                </button>
              </div>

              <p className="text-[10px] sm:text-sm text-slate-600 font-normal leading-relaxed">
                Curating instrumental tracks and soundscapes that fuel deep concentration during development.
              </p>
            </div>

            {/* Dynamic Sound Waves */}
            <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center gap-1 sm:gap-1.5 h-20 sm:h-28 shadow-inner">
              {[40, 75, 100, 60, 90, 45, 80, 100, 50, 70, 30].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 sm:w-2 rounded-full bg-gradient-to-t from-indigo-600 to-sky-400 transition-all duration-300 ${
                    isPlayingMusic ? 'animate-pulse' : 'opacity-40'
                  }`}
                  style={{
                    height: isPlayingMusic ? `${h}%` : '20%',
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.8s',
                  }}
                />
              ))}
            </div>
          </div>

          {/* 3. Competitive E-Sports (Precision reflexes) */}
          <div className="glass-card p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 flex flex-col justify-between space-y-3 sm:space-y-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-purple-50 text-purple-700 border border-purple-200 shrink-0">
                  <Gamepad2 className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-lg font-bold text-slate-950 font-display truncate">E-Sports</h3>
                  <span className="text-[9px] sm:text-xs text-purple-800 font-mono font-bold truncate block">Tactical Execution</span>
                </div>
              </div>

              <p className="text-[10px] sm:text-sm text-slate-600 font-normal leading-relaxed">
                Competitive gaming that sharpens spatial awareness, rapid decision-making, and strategic teamwork.
              </p>
            </div>

            {/* Click to Test Reflex Widget */}
            <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center h-20 sm:h-28 shadow-inner">
              <button
                onClick={() => {
                  setTargetHit(true);
                  setTimeout(() => setTargetHit(false), 800);
                }}
                className={`relative w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-dashed border-purple-400 flex items-center justify-center transition-all cursor-pointer ${
                  targetHit ? 'scale-110 bg-purple-600 border-solid' : 'hover:scale-105 bg-white'
                }`}
              >
                <span className={`text-[8px] sm:text-[10px] font-mono font-bold ${targetHit ? 'text-white' : 'text-purple-700'} text-center px-1`}>
                  {targetHit ? 'TARGET HIT! ⚡' : 'CLICK TO TEST REFLEXES'}
                </span>
              </button>
            </div>
          </div>

          {/* 4. Algorithmic Puzzles (Code logic snippets) */}
          <div className="glass-card p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-200 flex flex-col justify-between space-y-3 sm:space-y-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-2">
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  <Code2 className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-lg font-bold text-slate-950 font-display truncate">Algorithmic Puzzles</h3>
                  <span className="text-[9px] sm:text-xs text-emerald-800 font-mono font-bold truncate block">HackerRank & Logic</span>
                </div>
              </div>

              <p className="text-[10px] sm:text-sm text-slate-600 font-normal leading-relaxed">
                Refining time complexity (O(N log N)) and data structure optimization.
              </p>
            </div>

            {/* Mini Code Logic Challenge */}
            <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-950 text-white font-mono text-[9px] sm:text-xs space-y-2 border border-slate-800 shadow-inner">
              <div className="text-slate-400">// Time Complexity Check</div>
              <div className="text-emerald-400 truncate">
                while(left &lt; right) &#123; mid = ... &#125;
              </div>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-slate-400 text-[8px] sm:text-[10px]">
                  {puzzleSolved ? '✓ Solved: Binary Search O(log N)' : 'Target Complexity?'}
                </span>
                <button
                  onClick={() => setPuzzleSolved(!puzzleSolved)}
                  className="px-2 sm:px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[8px] sm:text-[10px] font-bold transition-all shrink-0"
                >
                  {puzzleSolved ? 'Reset' : 'Solve Log N'}
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
