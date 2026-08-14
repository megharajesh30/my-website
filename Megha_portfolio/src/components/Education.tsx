import React from 'react';
import { educationList } from '../data/portfolioData';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-white px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Academic Qualifications
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            Education
          </h2>
          <p className="font-inter text-[#475569] mt-2 text-base">
            Educational achievements from Bengaluru University and Karnataka State Board.
          </p>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Education Timeline / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="bg-white rounded-[16px] border border-[#DCE4E8] p-6 sm:p-8 shadow-2xs hover:shadow-xl hover:border-[#14B8A6] transition-all flex flex-col justify-between relative group"
            >
              {/* Score Badge */}
              <div className="absolute top-6 right-6 bg-[#F8FAFC] text-[#0F172A] border border-[#DCE4E8] font-poppins font-extrabold text-sm px-3 py-1 rounded-[20px] flex items-center gap-1 shadow-2xs">
                <Award className="w-4 h-4 text-[#0D9488]" />
                <span>{edu.score}</span>
              </div>

              <div>
                <div className="w-12 h-12 rounded-[12px] bg-[#F8FAFC] text-[#0D9488] border border-[#DCE4E8] flex items-center justify-center mb-6 group-hover:bg-[#0F766E] group-hover:text-white transition-all shadow-2xs">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <h3 className="font-poppins text-xl font-bold text-[#0F172A] pr-16 leading-snug">
                  {edu.degree}
                </h3>

                <p className="font-inter text-[#0D9488] font-bold text-sm mt-1">
                  {edu.institution}
                </p>

                <p className="font-inter text-xs text-[#475569] font-medium mt-0.5">
                  {edu.boardOrUniversity}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 font-inter text-sm text-[#475569]">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-[#DCE4E8] flex items-center justify-between font-inter text-xs text-[#475569]">
                <span>Verified Credentials</span>
                <span className="text-[#0F172A] font-bold">Distinction</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
