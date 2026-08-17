import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-sky-500/30 text-sky-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-sky-50/80">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>ENGINEERING METHODOLOGY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            FROM IDEA → SYSTEM
          </h2>
          <p className="text-slate-700 text-xs sm:text-base font-normal mt-2 max-w-xl leading-relaxed">
            "I enjoy breaking complex problems into smaller systems and turning ideas into working products."
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-full mt-4" />
        </div>

        {/* 4 Process Step Cards (Proportionally Balanced 4-Column Grid) */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3.5 md:gap-5 lg:gap-6 items-stretch">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-2.5 sm:p-4 md:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border border-slate-200 hover:border-indigo-400 transition-all group flex flex-col justify-between shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className="text-[8px] sm:text-[10px] md:text-xs font-mono font-bold text-indigo-800 px-1.5 sm:px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200">
                    STEP {step.step}
                  </span>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-indigo-600 group-hover:scale-125 transition-transform" />
                </div>

                <h3 className="text-[11px] sm:text-sm md:text-base lg:text-xl font-bold text-slate-950 font-display tracking-wide group-hover:text-indigo-600 transition-colors leading-snug">
                  {step.name}
                </h3>

                <p className="text-[9px] sm:text-xs md:text-sm text-slate-600 font-normal leading-relaxed mt-1 sm:mt-2">
                  {step.desc}
                </p>
              </div>

              <div className="pt-2 sm:pt-3 md:pt-4 mt-2.5 sm:mt-4 md:mt-6 border-t border-slate-100 flex items-center justify-end text-slate-400 group-hover:text-indigo-600 transition-colors">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
