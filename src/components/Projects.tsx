import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';
import { UniSwapPreview } from './ProjectPreviews/UniSwapPreview';
import { OCRPreview } from './ProjectPreviews/OCRPreview';
import { CGAPreview } from './ProjectPreviews/CGAPreview';
import { FakeNewsPreview } from './ProjectPreviews/FakeNewsPreview';
import { PackCheckPreview } from './ProjectPreviews/PackCheckPreview';
import { ClauseGuardPreview } from './ProjectPreviews/ClauseGuardPreview';
import { SentinelPreview } from './ProjectPreviews/SentinelPreview';
import { SolarSightPreview } from './ProjectPreviews/SolarSightPreview';
import { OCRWebPreview } from './ProjectPreviews/OCRWebPreview';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories: ProjectCategory[] = ['ALL', 'AI / ML', 'WEB', 'MOBILE'];

  const filteredProjects = selectedCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  const renderProjectPreview = (previewType: string) => {
    switch (previewType) {
      case 'uniswap': return <UniSwapPreview />;
      case 'ocr': return <OCRPreview />;
      case 'cga': return <CGAPreview />;
      case 'fakenews': return <FakeNewsPreview />;
      case 'packcheck': return <PackCheckPreview />;
      case 'clauseguard': return <ClauseGuardPreview />;
      case 'sentinel': return <SentinelPreview />;
      case 'solarsight': return <SolarSightPreview />;
      case 'ocrweb': return <OCRWebPreview />;
      default: return null;
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-indigo-50/80">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>FEATURED SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            THINGS I'VE BUILT
          </h2>
          <p className="text-slate-700 text-sm sm:text-base font-normal mt-2 max-w-lg leading-relaxed">
            From AI computer vision pipelines and NLP classifiers to student marketplaces and mobile applications.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/25 font-bold scale-105'
                  : 'glass-panel text-slate-700 hover:text-slate-950 hover:bg-white hover:border-slate-300 font-semibold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 gap-10">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                data-cursor="project"
                onClick={() => setActiveModalProject(project)}
                className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 hover:border-indigo-400 cursor-pointer group transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/15 flex flex-col lg:flex-row gap-8 items-stretch"
              >
                {/* Left Content Side */}
                <div className="lg:w-1/2 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
                        {String(idx + 1).padStart(2, '0')} — {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 group-hover:text-indigo-600 transition-colors font-display">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-indigo-700 mt-1 font-bold">
                      "{project.tagline}"
                    </p>

                    <p className="text-slate-700 text-sm sm:text-base font-normal leading-relaxed mt-4">
                      {project.description}
                    </p>

                    {/* Highlights pill tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.highlights.map((h, i) => (
                        <span key={i} className="text-[11px] font-sans px-3 py-1 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 font-medium">
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack badge list & Trigger button */}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="text-[10px] font-mono font-bold text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[10px] font-mono text-slate-500 px-2 py-1 font-semibold">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 group-hover:text-indigo-700 transition-colors shrink-0">
                      <span>Explore Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Right Interactive Mini Preview Widget */}
                <div className="lg:w-1/2 flex items-center justify-center pointer-events-auto">
                  <div className="w-full transform group-hover:scale-[1.01] transition-transform duration-500">
                    {renderProjectPreview(project.previewType)}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detailed Project Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
