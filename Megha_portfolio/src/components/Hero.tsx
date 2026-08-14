import React from 'react';
import { personalInfo, quickHighlights } from '../data/portfolioData';
import { ArrowRight, Download, Mail, GraduationCap, Code, Database, Users, CheckCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-[#0D9488]" />;
      case 'Code':
        return <Code className="w-6 h-6 text-[#0F172A]" />;
      case 'Database':
        return <Database className="w-6 h-6 text-[#0D9488]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#0F172A]" />;
      default:
        return <CheckCircle className="w-6 h-6 text-[#0D9488]" />;
    }
  };

  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#14B8A6]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0F172A]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[20px] bg-white border border-[#DCE4E8] text-[#0F172A] text-xs sm:text-sm font-medium tracking-wide shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#14B8A6] animate-pulse"></span>
              {personalInfo.label}
            </div>

            <div className="space-y-1">
              <h1 className="font-poppins text-3xl sm:text-[48px] font-semibold text-[#0F172A] leading-tight tracking-tight">
                Hello, I'm
              </h1>
              <h2 className="font-poppins text-4xl sm:text-[52px] font-bold text-[#0D9488] leading-tight tracking-tight">
                {personalInfo.name}
              </h2>
              <p className="font-poppins text-lg sm:text-xl font-medium text-[#0F172A] pt-1">
                BCA Graduate | Aspiring IT Professional
              </p>
            </div>

            <p className="font-inter text-base sm:text-[17px] text-[#475569] leading-relaxed max-w-2xl font-normal">
              {personalInfo.heroBio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#0F766E] hover:bg-[#115E59] text-white font-inter font-semibold text-[15px] shadow-md shadow-[#0F766E]/20 transition-all transform hover:-translate-y-0.5"
              >
                <span>View My Skills</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-white text-[#0F172A] font-inter font-semibold text-[15px] border border-[#DCE4E8] shadow-2xs hover:bg-slate-50 transition-all"
              >
                <Mail className="w-4 h-4 text-[#0D9488]" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Badges Row */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium text-[#475569]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A]"></span>
                <span>Bengaluru University Graduate (8.17 CGPA)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14B8A6]"></span>
                <span>Open for IT & Software Opportunities</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Profile Photo Frame + Teal Shape + Floating Cards */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[380px]">
              
              {/* Thin Teal Circular / Abstract Shape Behind Photo */}
              <div className="absolute -inset-4 rounded-full border-2 border-dashed border-[#14B8A6]/40 animate-[spin_40s_linear_infinite] pointer-events-none"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#14B8A6]/15 rounded-full blur-xl pointer-events-none"></div>

              {/* Main Photo Frame (24px Radius) */}
              <div className="relative bg-white rounded-[24px] border border-[#DCE4E8] p-4 shadow-xl z-10">
                <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-gradient-to-b from-slate-100 to-[#E6F4F1] flex flex-col items-center justify-between p-6 text-center border border-[#DCE4E8]/60">
                  
                  {/* CGPA Badge Top Corner */}
                  <div className="absolute top-3 right-3 bg-[#0F766E] text-white text-xs font-bold font-inter px-3 py-1 rounded-[20px] shadow-sm">
                    8.17 CGPA
                  </div>

                  {/* Professional Avatar Illustration */}
                  <div className="mt-6 my-auto flex flex-col items-center">
                    <div className="w-28 h-28 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-4xl font-poppins font-bold shadow-lg ring-4 ring-[#14B8A6]/30">
                      M
                    </div>
                    <h3 className="font-poppins text-xl font-bold text-[#0F172A] mt-4">
                      Megha S R
                    </h3>
                    <p className="font-inter text-xs font-semibold text-[#0D9488] mt-0.5">
                      BCA Graduate
                    </p>
                    <p className="font-inter text-[11px] text-[#475569] mt-0.5">
                      Bengaluru University
                    </p>
                  </div>

                  {/* Quick detail banner */}
                  <div className="w-full pt-3 border-t border-[#DCE4E8] flex items-center justify-between text-[11px] font-inter text-[#475569]">
                    <span>📍 Bengaluru Rural</span>
                    <span className="font-semibold text-[#0D9488]">Distinction Holder</span>
                  </div>
                </div>
              </div>

              {/* Floating Skill Badge 1: Python */}
              <div className="absolute -top-3 -left-4 z-20 bg-white border border-[#DCE4E8] px-3.5 py-2 rounded-[20px] shadow-md flex items-center gap-2 animate-bounce [animation-duration:3s]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#14B8A6]"></div>
                <span className="font-inter text-xs font-bold text-[#0F172A]">Python</span>
              </div>

              {/* Floating Skill Badge 2: SQL */}
              <div className="absolute top-1/2 -right-5 z-20 bg-white border border-[#DCE4E8] px-3.5 py-2 rounded-[20px] shadow-md flex items-center gap-2 animate-pulse">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0D9488]"></div>
                <span className="font-inter text-xs font-bold text-[#0F172A]">SQL</span>
              </div>

              {/* Floating Skill Badge 3: HTML */}
              <div className="absolute -bottom-3 left-6 z-20 bg-white border border-[#DCE4E8] px-3.5 py-2 rounded-[20px] shadow-md flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0F172A]"></div>
                <span className="font-inter text-xs font-bold text-[#0F172A]">HTML & CSS</span>
              </div>

            </div>
          </div>
        </div>

        {/* Quick Highlights Row */}
        <div className="mt-16 pt-10 border-t border-[#DCE4E8]">
          <h2 className="font-poppins text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-6 text-center">
            Quick Academic & Technical Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickHighlights.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[#DCE4E8] rounded-[16px] p-5 shadow-2xs hover:border-[#14B8A6] hover:shadow-md transition-all flex items-start gap-4 group"
              >
                <div className="p-3 rounded-[12px] bg-[#F8FAFC] text-[#0D9488] shrink-0 group-hover:bg-[#0F766E] group-hover:text-white transition-colors border border-[#DCE4E8]/60">
                  {getHighlightIcon(item.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-poppins text-base font-bold text-[#0F172A]">{item.title}</h3>
                  </div>
                  <p className="font-inter text-sm text-[#475569] mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
