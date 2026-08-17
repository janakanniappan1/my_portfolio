import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Calendar } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-emerald-500/30 text-emerald-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-emerald-50/80">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>VERIFIED ACCOMPLISHMENTS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            CERTIFICATIONS & HACKATHONS
          </h2>
          <p className="text-slate-700 text-xs sm:text-base font-normal mt-2 max-w-lg leading-relaxed">
            Verified academic badges, industry certifications, and competitive hackathon participation.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 via-indigo-600 to-sky-500 rounded-full mt-4" />
        </div>

        {/* 3 Achievement Cards (Proportionally Balanced 3-Column Grid) */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6 items-stretch">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-3 sm:p-5 md:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-slate-200 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <span className={`text-[8px] sm:text-[10px] font-mono px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-bold border ${
                    item.category === 'CERTIFICATION'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                      : item.category === 'HACKATHON'
                      ? 'bg-purple-50 text-purple-800 border-purple-200'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}>
                    {item.category}
                  </span>
                  
                  <div className="flex items-center gap-1 text-[9px] sm:text-[11px] font-mono font-medium text-slate-500">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span className="truncate">{item.date}</span>
                  </div>
                </div>

                <h3 className="text-xs sm:text-base lg:text-lg font-bold text-slate-950 group-hover:text-emerald-800 transition-colors font-display leading-snug">
                  {item.title}
                </h3>
                <p className="text-[9px] sm:text-xs text-sky-800 font-mono font-bold mt-0.5 sm:mt-1 truncate">
                  Issued: {item.issuer}
                </p>

                <p className="text-[10px] sm:text-xs md:text-sm text-slate-600 font-normal mt-1.5 sm:mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 sm:pt-3 md:pt-4 mt-2.5 sm:mt-4 md:mt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {item.skills.map((s, i) => (
                    <span key={i} className="text-[8px] sm:text-[10px] font-sans font-medium px-1.5 sm:px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                      {s}
                    </span>
                  ))}
                </div>
                {item.verified && (
                  <div className="flex items-center gap-1 text-[8px] sm:text-[10px] font-mono text-emerald-800 font-bold shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
                    <span className="hidden sm:inline">Verified</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
