import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Languages, Heart, Code2, BookOpen, Headphones, Check } from 'lucide-react';

export const InterestsLanguages: React.FC = () => {
  return (
    <section id="interests" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Languages Known */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[20px] bg-white border border-[#DCE4E8] text-[#0D9488] font-inter text-xs font-bold uppercase tracking-wider">
              <Languages className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Communication</span>
            </div>

            <h2 className="font-poppins text-3xl font-bold text-[#0F172A] tracking-tight">
              Languages Known
            </h2>

            <p className="font-inter text-[#475569] text-sm">
              Proficient in regional and professional working languages for smooth team communication.
            </p>

            <div className="space-y-4 pt-2">
              <div className="bg-white rounded-[16px] p-5 border border-[#DCE4E8] flex items-center justify-between shadow-2xs hover:border-[#14B8A6] transition-colors">
                <div>
                  <h3 className="font-poppins text-lg font-bold text-[#0F172A]">Kannada</h3>
                  <p className="font-inter text-xs text-[#475569] mt-0.5">Native / Mother Tongue</p>
                </div>
                <span className="px-3 py-1 rounded-[20px] bg-[#F8FAFC] text-[#0F172A] border border-[#DCE4E8] font-inter text-xs font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Native</span>
                </span>
              </div>

              <div className="bg-white rounded-[16px] p-5 border border-[#DCE4E8] flex items-center justify-between shadow-2xs hover:border-[#14B8A6] transition-colors">
                <div>
                  <h3 className="font-poppins text-lg font-bold text-[#0F172A]">English</h3>
                  <p className="font-inter text-xs text-[#475569] mt-0.5">Professional Working Proficiency</p>
                </div>
                <span className="px-3 py-1 rounded-[20px] bg-[#F8FAFC] text-[#0D9488] border border-[#DCE4E8] font-inter text-xs font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Fluent</span>
                </span>
              </div>
            </div>
          </div>

          {/* Interests Section */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[20px] bg-white border border-[#DCE4E8] text-[#0D9488] font-inter text-xs font-bold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Personal Development</span>
            </div>

            <h2 className="font-poppins text-3xl font-bold text-[#0F172A] tracking-tight">
              Interests & Hobbies
            </h2>

            <p className="font-inter text-[#475569] text-sm">
              Activities that foster analytical thinking, continuous learning, and mental focus.
            </p>

            <div className="space-y-4 pt-2">
              <div className="bg-white rounded-[16px] p-5 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
                <div className="w-10 h-10 rounded-[12px] bg-[#0F766E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">Programming</h3>
                  <p className="font-inter text-sm text-[#475569] mt-0.5">
                    Building logic, experimenting with code syntax, and solving algorithmic tasks.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[16px] p-5 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
                <div className="w-10 h-10 rounded-[12px] bg-[#0F172A] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">Reading</h3>
                  <p className="font-inter text-sm text-[#475569] mt-0.5">
                    Reading tech documentation, literature, and learning materials to broaden knowledge.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-[16px] p-5 border border-[#DCE4E8] flex items-start gap-4 shadow-2xs hover:border-[#14B8A6] transition-colors">
                <div className="w-10 h-10 rounded-[12px] bg-[#0F766E] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-poppins text-base font-bold text-[#0F172A]">Listening to Music</h3>
                  <p className="font-inter text-sm text-[#475569] mt-0.5">
                    Enhancing concentration, creativity, and mental relaxation during study sessions.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[12px] bg-white border border-[#DCE4E8] font-inter text-xs text-[#0F172A] font-semibold">
              💡 {personalInfo.interestsNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
