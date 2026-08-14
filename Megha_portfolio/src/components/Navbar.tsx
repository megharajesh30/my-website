import React, { useState, useEffect } from 'react';
import { Code2, Menu, X, FileCode, Mail } from 'lucide-react';

interface NavbarProps {
  onOpenCodeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCodeModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'education', 'skills', 'strengths', 'interests', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Strengths', href: '#strengths' },
    { name: 'Interests', href: '#interests' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0F172A] border-b border-[#1E293B] ${
        scrolled ? 'shadow-md shadow-black/20' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-[10px] bg-[#0F766E] text-white flex items-center justify-center font-poppins font-bold text-lg shadow-xs group-hover:bg-[#14B8A6] transition-all">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-poppins font-bold text-white text-[17px] tracking-tight leading-none group-hover:text-[#14B8A6] transition-colors">
              Megha S R
            </span>
            <span className="font-inter text-[12px] text-[#14B8A6] font-medium tracking-wide mt-0.5">
              BCA Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav - Inter 15px Medium */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-2 rounded-[10px] font-inter text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'text-white bg-[#1E293B] border border-[#14B8A6]/40 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-[#1E293B]/70'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Actions - Inter 15px SemiBold */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenCodeModal}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] font-inter text-[14px] font-semibold bg-[#1E293B] text-slate-200 hover:text-white hover:bg-[#334155] transition-all border border-slate-700 cursor-pointer"
            title="View HTML, CSS & JavaScript source files"
          >
            <FileCode className="w-4 h-4 text-[#14B8A6]" />
            <span>View HTML/CSS/JS</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-[10px] font-inter text-[15px] font-semibold bg-[#0F766E] hover:bg-[#115E59] text-white transition-all shadow-xs"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onOpenCodeModal}
            className="p-2 text-slate-300 hover:text-white rounded-[10px] hover:bg-[#1E293B]"
            title="HTML/CSS Source"
          >
            <FileCode className="w-5 h-5 text-[#14B8A6]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-[#1E293B] px-4 py-4 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-[10px] font-inter text-[15px] font-medium text-slate-200 hover:bg-[#1E293B] hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-[#1E293B] flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 rounded-[10px] font-inter text-[15px] font-semibold bg-[#0F766E] text-white"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
