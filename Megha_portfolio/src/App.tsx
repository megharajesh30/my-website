import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Strengths } from './components/Strengths';
import { InterestsLanguages } from './components/InterestsLanguages';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { StaticCodeModal } from './components/StaticCodeModal';

export default function App() {
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#475569] font-inter antialiased selection:bg-[#14B8A6]/20 selection:text-[#0F172A]">
      {/* Sticky Header / Navbar */}
      <Navbar onOpenCodeModal={() => setIsCodeModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Strengths />
        <InterestsLanguages />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Pure HTML, CSS, JS Static Code Modal */}
      <StaticCodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
      />
    </div>
  );
}
