import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Sparkles, ChevronRight, Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

// Palette of dynamic glowing colors for single letter hover
const HOVER_COLORS = [
  '#4f46e5', // Electric Indigo
  '#0284c7', // Sky Blue
  '#9333ea', // Royal Purple
  '#06b6d4', // Vivid Cyan
  '#ec4899', // Bright Pink
  '#10b981', // Emerald Teal
  '#8b5cf6', // Violet
  '#f59e0b', // Amber Sun
  '#3b82f6', // Sapphire
];

// Single letter spring-loaded interactive component
const InteractiveLetter: React.FC<{
  char: string;
  defaultClass?: string;
  colorIndex: number;
}> = ({ char, defaultClass = 'text-slate-950', colorIndex }) => {
  const hoverColor = HOVER_COLORS[colorIndex % HOVER_COLORS.length];

  return (
    <motion.span
      className={`inline-block select-none cursor-default transition-colors duration-150 origin-center ${defaultClass}`}
      whileHover={{
        scale: 1.25,
        y: -8,
        color: hoverColor,
        filter: `drop-shadow(0 10px 20px ${hoverColor}99)`,
      }}
      transition={{
        type: 'spring',
        stiffness: 550,
        damping: 14,
        mass: 0.1,
      }}
    >
      {char}
    </motion.span>
  );
};

// Interactive Phrase container that splits by words and letters
const InteractivePhrase: React.FC<{
  text: string;
  defaultClass?: string;
  startIndex?: number;
}> = ({ text, defaultClass, startIndex = 0 }) => {
  const words = text.split(' ');
  let letterCounter = startIndex;

  return (
    <span className="inline-flex flex-wrap justify-center gap-x-2 sm:gap-x-3.5">
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIdx) => {
            const idx = letterCounter++;
            return (
              <InteractiveLetter
                key={charIdx}
                char={char}
                defaultClass={defaultClass}
                colorIndex={idx}
              />
            );
          })}
        </span>
      ))}
    </span>
  );
};

interface HeroProps {
  onOpenFreelanceModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFreelanceModal }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const hoverSpring = {
    type: 'spring' as const,
    stiffness: 500,
    damping: 22,
    mass: 0.15,
  };

  const handleFreelanceClick = (e: React.MouseEvent) => {
    if (onOpenFreelanceModal) {
      e.preventDefault();
      onOpenFreelanceModal();
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 px-6 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-4 sm:gap-5"
        >
          {/* Freelance & Status Badges (Identical to Desktop) */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-2.5">
            <motion.div
              onClick={handleFreelanceClick}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={hoverSpring}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-emerald-500/30 text-emerald-900 text-xs font-mono font-bold tracking-wider shadow-sm bg-emerald-50/90 cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <span>READY FOR FREELANCE PROJECTS</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              transition={hoverSpring}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-200 text-indigo-800 text-xs font-mono font-bold bg-indigo-50/70 cursor-default"
            >
              <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
              <span>Full-Stack Websites • Web Apps • AI Systems</span>
            </motion.div>
          </motion.div>

          {/* Subtitle Role Indicator */}
          <motion.div variants={itemVariants}>
            <p className="text-xs sm:text-sm font-mono tracking-widest text-indigo-700 uppercase font-bold">
              AI/ML Developer • Java Programmer • Freelance Builder
            </p>
          </motion.div>

          {/* Introduce Jana with letter hover */}
          <motion.div variants={itemVariants} className="mt-0.5">
            <h2 className="text-xl sm:text-2xl font-sans text-slate-700 font-medium tracking-tight">
              Hi, I'm{' '}
              <span className="inline-block font-extrabold underline decoration-indigo-600/60 decoration-2 underline-offset-8">
                <InteractivePhrase text={PERSONAL_INFO.name} defaultClass="text-slate-950" startIndex={0} />
              </span>
              .
            </h2>
          </motion.div>

          {/* Main Headline with Letter Hover */}
          <motion.div
            variants={itemVariants}
            className="max-w-4xl select-none cursor-default my-1 w-full"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.12] font-display flex flex-col items-center">
              {/* Line 1: BUILDING IDEAS INTO */}
              <div className="block">
                <InteractivePhrase
                  text="BUILDING IDEAS INTO"
                  defaultClass="text-slate-950"
                  startIndex={0}
                />
              </div>

              {/* Line 2: INTELLIGENT EXPERIENCES. */}
              <div className="block mt-1 sm:mt-2">
                <InteractivePhrase
                  text="INTELLIGENT EXPERIENCES."
                  defaultClass="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-sky-600 to-purple-600"
                  startIndex={18}
                />
              </div>
            </h1>
          </motion.div>

          {/* Supporting Text */}
          <motion.div variants={itemVariants} className="max-w-2xl mt-1 sm:mt-2 px-2">
            <p className="text-base sm:text-lg text-slate-700 font-normal leading-relaxed">
              I build intelligent applications, full-stack websites, and real-world digital experiences.{' '}
              <span className="font-semibold text-slate-900">Available for freelance client projects.</span>
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mt-4 sm:mt-6">
            <button
              onClick={handleFreelanceClick}
              className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white text-sm font-sans font-bold shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/35 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <span>Hire for Freelance</span>
              <ChevronRight className="w-4 h-4 text-sky-100 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#projects"
              className="px-8 py-3.5 rounded-full glass-panel border border-slate-300/90 text-slate-900 hover:text-indigo-600 hover:border-indigo-400 hover:bg-white text-sm font-sans font-bold shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Explore My Work</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-12 sm:mt-16 flex flex-col items-center gap-2"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 group text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <span className="text-[11px] font-mono font-bold tracking-widest uppercase">
              SCROLL TO EXPLORE
            </span>
            <div className="w-6 h-10 rounded-full border-2 border-slate-400/90 flex items-start justify-center p-1.5 group-hover:border-indigo-600 transition-colors bg-white/80 shadow-sm">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-indigo-600 shadow-sm"
              />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
