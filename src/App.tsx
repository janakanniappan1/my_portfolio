import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { FullPageBackground } from './components/FullPageBackground';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Achievements } from './components/Achievements';
import { CodingSection } from './components/CodingSection';
import { Interests } from './components/Interests';
import { WhatDrivesMe } from './components/WhatDrivesMe';
import { Contact } from './components/Contact';
import { Terminal } from './components/Terminal';
import { Footer } from './components/Footer';
import { FreelanceInquiryModal } from './components/FreelanceInquiryModal';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isFreelanceModalOpen, setIsFreelanceModalOpen] = useState(false);

  // Zero-overhead IntersectionObserver for 120 FPS buttery-smooth scrolling
  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'process', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-900 font-sans relative overflow-x-hidden">
      {/* World-Class Full Page Living Interactive Background Animation (60-120 FPS GPU Accelerated) */}
      <FullPageBackground />

      {/* Desktop Custom Magnet Cursor (0 React Re-renders) */}
      <CustomCursor />

      {/* Floating Pill Navbar */}
      <Navbar
        activeSection={activeSection}
        onOpenFreelanceModal={() => setIsFreelanceModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero onOpenFreelanceModal={() => setIsFreelanceModalOpen(true)} />
        <About />
        <TechStack />
        <Projects />
        <Process />
        <Achievements />
        <CodingSection />
        <Interests />
        <WhatDrivesMe />
        <Contact onOpenFreelanceModal={() => setIsFreelanceModalOpen(true)} />
        <Terminal />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Freelance Project Questionnaire Modal */}
      <FreelanceInquiryModal
        isOpen={isFreelanceModalOpen}
        onClose={() => setIsFreelanceModalOpen(false)}
      />
    </div>
  );
}

export default App;
