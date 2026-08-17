import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Coffee, FileCode, Code, Terminal, Cpu, Layers, Eye, ScanText, 
  Flame, Atom, Braces, Layout, Zap, Database, GitBranch, Server, Wrench, Sparkles
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return <Coffee className="w-5 h-5 text-amber-600" />;
      case 'FileCode': return <FileCode className="w-5 h-5 text-blue-600" />;
      case 'Code': return <Code className="w-5 h-5 text-indigo-600" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-slate-800" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-orange-600" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-600" />;
      case 'Eye': return <Eye className="w-5 h-5 text-teal-600" />;
      case 'ScanText': return <ScanText className="w-5 h-5 text-sky-600" />;
      case 'Flame': return <Flame className="w-5 h-5 text-rose-500" />;
      case 'Atom': return <Atom className="w-5 h-5 text-cyan-600" />;
      case 'Braces': return <Braces className="w-5 h-5 text-yellow-600" />;
      case 'Layout': return <Layout className="w-5 h-5 text-indigo-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-emerald-600" />;
      case 'Database': return <Database className="w-5 h-5 text-blue-600" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-red-500" />;
      case 'Server': return <Server className="w-5 h-5 text-slate-700" />;
      default: return <Wrench className="w-5 h-5 text-indigo-600" />;
    }
  };

  const categories = ['ALL', ...SKILL_CATEGORIES.map(c => c.title)];

  const filteredCategories = activeCategory === 'ALL'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.title === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-8 lg:px-12 relative z-10 scroll-mt-24 sm:scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-sky-500/30 text-sky-800 text-xs font-mono font-bold tracking-widest uppercase mb-3 bg-sky-50/80">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>INTERACTIVE CONSTELLATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight font-display">
            TOOLS I BUILD WITH
          </h2>
          <p className="text-slate-700 text-sm sm:text-base font-normal mt-2 max-w-xl leading-relaxed">
            Categorized technical stack focused on core languages, AI frameworks, web engineering, and database systems.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 via-sky-500 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/25 font-bold scale-105'
                  : 'glass-panel text-slate-700 hover:text-slate-950 hover:bg-white hover:border-slate-300 font-semibold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Stack Grid */}
        <div className="space-y-10">
          {filteredCategories.map((catGroup, idx) => (
            <motion.div
              key={catGroup.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-6 sm:p-8 rounded-3xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="text-xl font-bold text-slate-950 font-display flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                    {catGroup.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1 leading-relaxed">
                    {catGroup.description}
                  </p>
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                  {catGroup.skills.length} TECHNOLOGIES
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {catGroup.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.04, y: -4 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    className={`p-4 rounded-2xl border transition-all duration-300 flex items-center gap-3.5 group cursor-default ${
                      skill.highlight
                        ? 'bg-gradient-to-b from-indigo-50/80 to-white border-indigo-200 shadow-sm hover:border-indigo-400 hover:shadow-md'
                        : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl transition-colors shrink-0 ${
                      skill.highlight ? 'bg-indigo-100 group-hover:bg-indigo-200' : 'bg-slate-100 group-hover:bg-slate-200'
                    }`}>
                      {getIconComponent(skill.icon)}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-900 font-sans group-hover:text-indigo-600 transition-colors">
                        {skill.name}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
