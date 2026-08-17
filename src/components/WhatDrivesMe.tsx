import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Target, RefreshCw, Compass } from 'lucide-react';

export const WhatDrivesMe: React.FC = () => {
  const drivers = [
    { title: "Continuous Curiosity", desc: "Never settling for basic syntax — diving deep into low-level logic and model architectures.", icon: Compass, color: "text-sky-800 bg-sky-50 border-sky-200" },
    { title: "Real-World Utility", desc: "Building software that solves tangible problems for students, businesses, and communities.", icon: Target, color: "text-indigo-800 bg-indigo-50 border-indigo-200" },
    { title: "Rapid Adaptation", desc: "Quickly transitioning between Java OOP backend structures, React state UI, and ML pipelines.", icon: RefreshCw, color: "text-emerald-800 bg-emerald-50 border-emerald-200" },
    { title: "Algorithmic Precision", desc: "Valuing clean code structures, predictable state management, and optimized time complexity.", icon: Zap, color: "text-amber-800 bg-amber-50 border-amber-200" }
  ];

  return (
    <section id="what-drives-me" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-indigo-50/80">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            WHAT DRIVES ME
          </h2>
          <p className="text-slate-700 text-xs sm:text-base font-normal mt-2 max-w-lg leading-relaxed">
            Core principles guiding my development process as an AI/ML student and product developer.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-full mt-4" />
        </div>

        {/* 4 Pillar Cards (Proportionally Balanced 4-Column Grid) */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3.5 md:gap-5 lg:gap-6 items-stretch">
          {drivers.map((driver, idx) => {
            const Icon = driver.icon;
            return (
              <motion.div
                key={driver.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-2.5 sm:p-4 md:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 hover:border-indigo-400 transition-all flex flex-col justify-between group shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className={`p-1.5 sm:p-2.5 md:p-3 rounded-xl sm:rounded-2xl border w-fit mb-2.5 sm:mb-4 shadow-sm ${driver.color}`}>
                    <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                  </div>

                  <h3 className="text-[11px] sm:text-sm md:text-base lg:text-lg font-bold text-slate-950 font-display group-hover:text-indigo-600 transition-colors leading-snug">
                    {driver.title}
                  </h3>

                  <p className="text-[9px] sm:text-xs md:text-sm text-slate-600 font-normal leading-relaxed mt-1 sm:mt-2">
                    {driver.desc}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 md:pt-4 mt-2.5 sm:mt-4 md:mt-6 border-t border-slate-100 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-slate-500 font-bold">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-indigo-600" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
