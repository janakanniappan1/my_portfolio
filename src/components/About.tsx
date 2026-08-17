import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Award, Brain, Sparkles, CheckCircle2, MapPin, Sparkle, Code, Briefcase } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION } from '../data/portfolioData';

export const About: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [cgpaCounter, setCgpaCounter] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const target = PERSONAL_INFO.cgpa;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCgpaCounter(target);
        clearInterval(timer);
      } else {
        setCgpaCounter(parseFloat(start.toFixed(2)));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section id="about" ref={ref} className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-indigo-50/80">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>IDENTITY & ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            THE PERSON BEHIND THE CODE
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-full mt-4" />
        </div>

        {/* STRICT 2-Column Desktop-Identical Layout (Left: Image + Highlights, Right: Bio & Metrics) */}
        <div className="grid grid-cols-12 gap-3.5 sm:gap-6 lg:gap-8 items-stretch">
          
          {/* LEFT SIDE: Portrait Photo Card + Highlights Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5 lg:col-span-4 glass-card p-3 sm:p-5 rounded-2xl sm:rounded-3xl flex flex-col justify-between relative overflow-hidden group shadow-xl shadow-slate-200/50 border border-slate-200 hover:border-indigo-400/80 transition-all duration-500 w-full"
          >
            {/* Image Container */}
            <div className="relative w-full aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden shadow-inner bg-slate-100 mx-auto">
              <img
                src="/profile.jpg"
                alt="Jana Kanniappan"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Scrim Overlay for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20 pointer-events-none" />

              {/* Top Floating Badge */}
              <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/90 backdrop-blur-md text-[9px] sm:text-[10px] font-mono font-bold text-indigo-900 shadow-md">
                  <Sparkle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-indigo-600" />
                  <span>AI/ML & Java</span>
                </span>
                <span className="flex h-2 w-2 sm:h-2.5 sm:w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-500"></span>
                </span>
              </div>

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/10 text-white">
                <h4 className="text-xs sm:text-base font-bold font-display text-white truncate">
                  {PERSONAL_INFO.name}
                </h4>
                <div className="flex items-center gap-1 text-[9px] sm:text-[11px] font-mono text-slate-300 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-indigo-400 shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.college}</span>
                </div>
              </div>
            </div>

            {/* Quick Profile Highlights Widget */}
            <div className="my-2.5 sm:my-4 space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[10px] sm:text-xs">
                <span className="font-mono text-slate-500 font-medium flex items-center gap-1 sm:gap-1.5">
                  <Sparkle className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-indigo-600 shrink-0" />
                  <span>Domain</span>
                </span>
                <span className="font-bold text-slate-900 font-sans truncate">AI & Data Eng.</span>
              </div>

              <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[10px] sm:text-xs">
                <span className="font-mono text-slate-500 font-medium flex items-center gap-1 sm:gap-1.5">
                  <Code className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-sky-600 shrink-0" />
                  <span>Core Tech</span>
                </span>
                <span className="font-bold text-slate-900 font-sans truncate">Java • Python • React</span>
              </div>

              <div className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-[10px] sm:text-xs">
                <span className="font-mono text-emerald-800 font-bold flex items-center gap-1 sm:gap-1.5">
                  <Briefcase className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-emerald-600 shrink-0" />
                  <span>Freelance</span>
                </span>
                <span className="font-bold text-emerald-700 font-sans truncate">Available for Hire</span>
              </div>
            </div>

            {/* Status Bar */}
            <div className="pt-2 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs font-mono">
              <span className="text-slate-500 font-medium">Undergraduate</span>
              <span className="font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                2024 – 2028
              </span>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Biography, Approach & Academic Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-7 lg:col-span-8 flex flex-col justify-between gap-3 sm:gap-6"
          >
            {/* Biography Glass Card */}
            <div className="glass-card p-4 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl flex flex-col justify-between relative overflow-hidden flex-1">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none hidden sm:block">
                <Brain className="w-48 h-48 text-indigo-600" />
              </div>

              <div>
                <span className="text-[10px] sm:text-xs font-mono text-indigo-700 tracking-widest uppercase font-bold">
                  BIOGRAPHY & APPROACH
                </span>
                <h3 className="text-sm sm:text-2xl lg:text-3xl font-bold text-slate-950 mt-1 sm:mt-2 mb-2 sm:mb-4 font-display leading-snug">
                  Tech-focused builder passionate about continuous learning & engineering real-world systems.
                </h3>
                <p className="text-slate-700 text-xs sm:text-base leading-relaxed mb-3 sm:mb-6 font-normal">
                  {PERSONAL_INFO.story}
                </p>

                {/* 2 Feature Cards Side-by-Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mt-2 sm:mt-6">
                  <div className="flex items-start gap-2.5 sm:gap-3.5 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-950 font-sans">Fast Adaptability</h4>
                      <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed hidden sm:block">Quickly mastering modern frameworks & tooling.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 sm:gap-3.5 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-950 font-sans">Systemic Thinking</h4>
                      <p className="text-[10px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed hidden sm:block">Deconstructing challenges into practical steps.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Performance & Degree Highlights (2 Cards Side-by-Side) */}
            <div className="grid grid-cols-12 gap-2.5 sm:gap-6">
              {/* CGPA Card (Always Single Line '7.92 / 10' with flex-nowrap) */}
              <div className="col-span-5 glass-card p-2.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/70 flex items-center justify-between relative overflow-hidden group shadow-md sm:shadow-lg shadow-indigo-100/40">
                <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all" />
                <div className="min-w-0 pr-1">
                  <span className="text-[8px] sm:text-xs font-mono text-indigo-700 uppercase tracking-widest font-bold block truncate">
                    CGPA METRIC
                  </span>
                  
                  {/* Single Line Number + '/ 10' */}
                  <div className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap flex-nowrap mt-0.5 sm:mt-1.5">
                    <span className="text-base sm:text-3xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600 font-display tracking-tight leading-none">
                      {cgpaCounter.toFixed(2)}
                    </span>
                    <span className="text-[10px] sm:text-sm lg:text-lg font-mono text-slate-500 font-bold shrink-0">
                      / 10
                    </span>
                  </div>

                  <p className="text-[8px] sm:text-[11px] text-slate-600 mt-0.5 sm:mt-1 font-medium truncate">
                    B.Tech AI & Data
                  </p>
                </div>

                <div className="w-7 h-7 sm:w-11 sm:h-11 lg:w-14 lg:h-14 rounded-lg sm:rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md sm:shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform shrink-0">
                  <Award className="w-4 h-4 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                </div>
              </div>

              {/* Institution Card */}
              <div className="col-span-7 glass-card p-2.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-3xl flex flex-col justify-between">
                <div className="flex items-center gap-1.5 sm:gap-3 mb-1 sm:mb-2">
                  <div className="p-1 sm:p-2.5 rounded-md sm:rounded-xl bg-sky-100 text-sky-800 border border-sky-200 shrink-0">
                    <GraduationCap className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[7px] sm:text-[10px] font-mono font-bold text-sky-800 uppercase tracking-wider block">
                      {EDUCATION.period}
                    </span>
                    <h4 className="text-[9px] sm:text-sm font-bold text-slate-950 font-display truncate">
                      {EDUCATION.institution}
                    </h4>
                  </div>
                </div>
                <p className="text-[8px] sm:text-xs text-slate-700 font-medium truncate">
                  {EDUCATION.degree}
                </p>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
