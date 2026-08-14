import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Target, Award, BookOpen, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white border-y border-[#DCE4E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-[#F8FAFC] px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Professional Introduction
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Main About Text */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="bg-[#F8FAFC] rounded-[16px] p-6 sm:p-8 border border-[#DCE4E8] shadow-2xs">
              <h3 className="font-poppins text-xl font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0D9488]" />
                <span>Background & Enthusiasm</span>
              </h3>
              <p className="font-inter text-[#475569] text-base sm:text-[17px] leading-relaxed font-normal">
                {personalInfo.aboutBio}
              </p>
            </div>

            {/* Career Goal Highlight Box */}
            <div className="bg-[#0F172A] rounded-[16px] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-32 h-32 bg-[#14B8A6]/20 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-2 text-[#14B8A6] font-bold text-xs uppercase tracking-wider mb-2 font-inter">
                <Target className="w-4 h-4 text-[#14B8A6]" />
                <span>Career Goal</span>
              </div>
              
              <p className="font-inter text-slate-100 text-base sm:text-lg leading-relaxed font-medium">
                "{personalInfo.careerGoal}"
              </p>
            </div>
          </div>

          {/* Quick Metrics & Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-white rounded-[16px] p-6 border border-[#DCE4E8] flex items-center gap-5 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-14 h-14 rounded-[12px] bg-[#0F766E] text-white flex items-center justify-center font-poppins font-bold text-lg shrink-0 px-1 shadow-md shadow-[#0F766E]/20">
                8.17
              </div>
              <div>
                <h4 className="font-poppins text-base font-bold text-[#0F172A]">BCA CGPA</h4>
                <p className="font-inter text-sm text-[#475569]">Bengaluru University Graduation</p>
              </div>
            </div>

            <div className="bg-white rounded-[16px] p-6 border border-[#DCE4E8] flex items-center gap-5 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-14 h-14 rounded-[12px] bg-[#0F172A] text-white flex items-center justify-center font-poppins font-bold text-xl shrink-0">
                89.6%
              </div>
              <div>
                <h4 className="font-poppins text-base font-bold text-[#0F172A]">PUC Score</h4>
                <p className="font-inter text-sm text-[#475569]">Karnataka State Board</p>
              </div>
            </div>

            <div className="bg-white rounded-[16px] p-6 border border-[#DCE4E8] flex items-center gap-5 shadow-2xs hover:border-[#14B8A6] transition-colors">
              <div className="w-14 h-14 rounded-[12px] bg-[#0F766E] text-white flex items-center justify-center font-poppins font-bold text-xl shrink-0">
                80%
              </div>
              <div>
                <h4 className="font-poppins text-base font-bold text-[#0F172A]">SSLC Score</h4>
                <p className="font-inter text-sm text-[#475569]">Karnataka State Board</p>
              </div>
            </div>

            <div className="bg-white rounded-[16px] p-6 border border-[#DCE4E8] flex items-center gap-5 shadow-2xs">
              <div className="w-14 h-14 rounded-[12px] bg-[#0F172A] text-white flex items-center justify-center font-poppins font-bold text-xl shrink-0 shadow-xs">
                <BookOpen className="w-6 h-6 text-[#14B8A6]" />
              </div>
              <div>
                <h4 className="font-poppins text-base font-bold text-[#0F172A]">Core Focus</h4>
                <p className="font-inter text-sm text-[#475569]">Programming, Databases & Problem Solving</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
