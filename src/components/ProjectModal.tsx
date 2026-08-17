import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Cpu, Layers, Sparkles, AlertCircle, Rocket } from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [project]);

  // Reset scroll position when opening a project
  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none pointer-events-auto"
        style={{ transform: 'translate3d(0,0,0)' }}
      >
        {/* Full Backdrop with High-Performance Deep Scrim */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 z-[9999]"
          style={{ willChange: 'opacity' }}
        />

        {/* Modal Window Container (Single Smooth Scroll Engine) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: 'spring', damping: 28, stiffness: 380 }}
          className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-[10000] my-auto max-h-[90vh] flex flex-col select-text"
          style={{
            transform: 'translate3d(0,0,0)',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Top Bar Header */}
          <div className="bg-white/95 px-6 py-4 border-b border-slate-200 flex items-center justify-between z-20 shrink-0 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                {project.category}
              </span>
              <h3 className="text-lg font-bold text-slate-950 font-display truncate max-w-xs sm:max-w-md">
                {project.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 hover:text-slate-950 transition-colors shadow-sm cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body - Hardware-Accelerated Smooth Scroll */}
          <div
            ref={scrollContainerRef}
            className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans flex-1 overscroll-contain"
            style={{
              WebkitOverflowScrolling: 'touch',
              transform: 'translate3d(0,0,0)',
              willChange: 'scroll-position',
            }}
          >
            {/* Tagline & Subtitle */}
            <div className="space-y-2 text-left">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-display">
                {project.subtitle}
              </h2>
              <p className="text-indigo-700 font-mono text-sm font-bold">
                "{project.tagline}"
              </p>
            </div>

            {/* 01 Overview */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-left">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-700 font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>01 — OVERVIEW</span>
              </div>
              <p className="text-slate-700 text-base leading-relaxed font-normal">
                {project.longDescription}
              </p>
            </div>

            {/* 02 Problem vs Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-rose-50/90 border border-rose-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-rose-800 font-bold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>02 — THE PROBLEM</span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-50/90 border border-emerald-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>03 — THE SOLUTION</span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* 04 System Architecture */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-left">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-800 font-bold uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-sky-600" />
                <span>04 — SYSTEM ARCHITECTURE</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.architecture.map((arch, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 font-mono flex items-center gap-2 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-sky-600 shrink-0" />
                    <span>{arch}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 05 Key Features */}
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-800 font-bold uppercase tracking-wider">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>05 — KEY FEATURES</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 06 Technologies Used */}
            <div className="space-y-3 text-left">
              <div className="text-xs font-mono text-slate-600 font-bold uppercase tracking-wider">
                06 — TECHNOLOGIES
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-mono font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* 07 Outcome & Learnings */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-sky-50 border border-indigo-200 space-y-2 text-left shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-bold uppercase tracking-wider">
                <Rocket className="w-4 h-4 text-emerald-600" />
                <span>07 — OUTCOME & ENGINEERING LEARNINGS</span>
              </div>
              <p className="text-sm text-slate-700 font-normal leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
            <span className="text-xs font-mono text-slate-500 font-medium">Jana Kanniappan Project Case Study</span>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Close Case Study
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
