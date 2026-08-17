import React, { useState } from 'react';
import { Mail, Sparkles, Copy, Check, ArrowUpRight, Code, Layers, Zap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactProps {
  onOpenFreelanceModal?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenFreelanceModal }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFreelanceClick = (e: React.MouseEvent) => {
    if (onOpenFreelanceModal) {
      e.preventDefault();
      onOpenFreelanceModal();
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card p-5 sm:p-14 lg:p-16 rounded-3xl border border-indigo-200/90 bg-gradient-to-br from-white via-indigo-50/60 to-sky-50/60 shadow-2xl relative overflow-hidden text-center flex flex-col items-center">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300/80 text-emerald-900 text-xs font-mono font-bold tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AVAILABLE FOR FREELANCE & FULL-STACK PROJECTS</span>
          </div>

          {/* Section Heading */}
          <h2 className="text-2xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight max-w-3xl font-display leading-[1.1]">
            LET'S BUILD YOUR NEXT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600">
              WEBSITE OR PROJECT.
            </span>
          </h2>

          {/* Subtext */}
          <p className="text-slate-700 text-xs sm:text-lg font-normal mt-3 sm:mt-4 max-w-2xl leading-relaxed">
            Need a modern full-stack website, portfolio, web application, or AI-integrated MVP? I'm available for freelance projects with fast turnaround.
          </p>

          {/* Freelance Services Feature Grid (3 Columns Side-by-Side Across All Viewports) */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3.5 my-6 sm:my-8 w-full max-w-3xl text-left">
            <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1 sm:gap-2 text-indigo-700 mb-1 font-sans font-bold text-[11px] sm:text-sm">
                <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Web Apps</span>
              </div>
              <p className="text-[9px] sm:text-xs text-slate-600 leading-relaxed">
                React, TypeScript, APIs & databases.
              </p>
            </div>

            <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1 sm:gap-2 text-sky-700 mb-1 font-sans font-bold text-[11px] sm:text-sm">
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Websites & UI</span>
              </div>
              <p className="text-[9px] sm:text-xs text-slate-600 leading-relaxed">
                Fast landing pages with luxury animations.
              </p>
            </div>

            <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1 sm:gap-2 text-emerald-700 mb-1 font-sans font-bold text-[11px] sm:text-sm">
                <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">AI Integration</span>
              </div>
              <p className="text-[9px] sm:text-xs text-slate-600 leading-relaxed">
                Intelligent ML pipelines & vision models.
              </p>
            </div>
          </div>

          {/* Contact Action Buttons (3 Buttons Side-by-Side in One Row) */}
          <div className="flex flex-row items-center justify-center gap-2 sm:gap-4 mt-2 w-full">
            {/* Start a Project Button - Opens Interactive Questionnaire */}
            <button
              onClick={handleFreelanceClick}
              className="group px-3 sm:px-8 py-2.5 sm:py-4 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white font-sans text-xs sm:text-sm font-bold shadow-lg sm:shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/35 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 sm:gap-3 cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-200" />
              <span className="truncate">Start a Freelance Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Copy Email Button */}
            <button
              onClick={handleCopyEmail}
              className="px-3 sm:px-8 py-2.5 sm:py-4 rounded-full glass-panel border border-slate-300 text-slate-900 font-sans text-xs sm:text-sm font-bold hover:border-indigo-400 hover:bg-white hover:text-indigo-600 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 sm:gap-3 shadow-sm cursor-pointer shrink-0"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
              <span className="truncate">{copied ? 'EMAIL COPIED!' : 'Copy Email Address'}</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
              )}
            </button>

            {/* LinkedIn Button */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 sm:px-8 py-2.5 sm:py-4 rounded-full glass-panel border border-slate-300 text-slate-900 font-sans text-xs sm:text-sm font-bold hover:border-indigo-400 hover:bg-white hover:text-indigo-600 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 sm:gap-3 shadow-sm shrink-0"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-sky-600" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span className="truncate">LinkedIn</span>
            </a>
          </div>

          {/* Direct Email Address Display */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-200 flex flex-row items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono text-slate-600">
            <span>Direct Freelance Inquiries:</span>
            <a href={`mailto:${PERSONAL_INFO.email}?subject=Freelance%20Project%20Inquiry`} className="text-indigo-700 hover:text-indigo-800 hover:underline font-bold">
              {PERSONAL_INFO.email}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
