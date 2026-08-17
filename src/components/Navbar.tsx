import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onOpenFreelanceModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenFreelanceModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'PROCESS', href: '#process' },
    { name: 'ACHIEVEMENTS', href: '#achievements' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleFreelanceClick = (e: React.MouseEvent) => {
    if (onOpenFreelanceModal) {
      e.preventDefault();
      onOpenFreelanceModal();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 lg:px-12 transition-all duration-300 pointer-events-none ${
        scrolled
          ? 'py-2.5 sm:py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
          : 'pt-4 sm:pt-6'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto gap-2">
        
        {/* Brand Logo with Real Photo */}
        <a
          href="#hero"
          className="flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full glass-panel hover:border-indigo-400/60 hover:shadow-md hover:shadow-indigo-500/10 transition-all duration-300 group shrink-0"
        >
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-indigo-600 via-sky-500 to-purple-500 shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/profile.jpg"
              alt="Jana Kanniappan"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col text-left min-w-0">
            <span className="text-xs font-mono tracking-wider font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase font-semibold truncate hidden sm:block">
              AI/ML & Java Developer
            </span>
          </div>
        </a>

        {/* Desktop Floating Pill Navigation (Visible on lg+ screens 1024px+) */}
        <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full glass-panel shadow-lg shadow-slate-200/50">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-mono tracking-wider rounded-full transition-all duration-300 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100 font-semibold'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-sky-500 rounded-full -z-10 shadow-md shadow-indigo-500/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Quick Status Action / Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleFreelanceClick}
            className="hidden sm:flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-sans font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500 hover:from-indigo-700 hover:to-sky-600 shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/35 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-200 animate-pulse shrink-0" />
            <span>HIRE FREELANCE</span>
          </button>

          {/* Toggle for screens < 1024px (Mobile & Tablet) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 sm:p-2.5 rounded-full glass-panel text-slate-700 hover:text-slate-950 hover:bg-white transition-all shadow-sm cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Animated Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden mt-2 max-w-sm mx-auto p-4 rounded-3xl glass-panel shadow-2xl pointer-events-auto border border-slate-200"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 text-xs font-mono tracking-wider rounded-2xl transition-all ${
                    activeSection === link.name.toLowerCase()
                      ? 'bg-gradient-to-r from-indigo-600 to-sky-500 text-white font-bold shadow-md shadow-indigo-500/20'
                      : 'text-slate-800 hover:bg-slate-100 font-medium'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-200 mt-2">
                <button
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleFreelanceClick(e);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-sans font-bold text-white bg-gradient-to-r from-indigo-600 to-sky-500 shadow-md shadow-indigo-500/20 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-sky-200" />
                  <span>START A FREELANCE PROJECT</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
