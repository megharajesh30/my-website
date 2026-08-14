import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Mail, Linkedin, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 py-12 border-t border-[#DCE4E8]/20 relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#14B8A6]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 font-inter">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          {/* Brand Info */}
          <div>
            <a href="#home" className="font-poppins text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span>Megha <span className="text-[#0D9488]">S R</span></span>
              <span className="text-xs bg-[#F8FAFC] text-[#0F172A] border border-[#DCE4E8] px-2.5 py-0.5 rounded-[20px] font-bold">
                BCA Portfolio
              </span>
            </a>
            <p className="text-xs text-slate-300 mt-1">
              BCA Graduate from Bengaluru University (8.17 CGPA) • Aspiring IT Professional
            </p>
          </div>

          {/* Quick Contact Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-200">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 text-white hover:text-[#14B8A6] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0D9488]" />
              <span>{personalInfo.email}</span>
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-1.5 text-white hover:text-[#14B8A6] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0D9488]" />
              <span>+91 {personalInfo.phone}</span>
            </a>

            <div className="flex items-center gap-1.5 text-slate-200">
              <Linkedin className="w-4 h-4 text-[#0D9488]" />
              <span>{personalInfo.linkedIn}</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#0D9488]" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-[10px] bg-white/10 text-white hover:bg-[#0F766E] border border-white/20 transition-all flex items-center gap-2 text-xs font-semibold cursor-pointer shadow-2xs"
            title="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Copyright notice */}
        <div className="pt-8 text-center text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Megha S R. All rights reserved.</p>
          <p className="text-slate-200 font-semibold">Midnight Navy (#0F172A) & Teal Palette</p>
        </div>
      </div>
    </footer>
  );
};
