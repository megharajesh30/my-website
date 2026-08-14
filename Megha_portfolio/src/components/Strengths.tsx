import React from 'react';
import { strengthsList } from '../data/portfolioData';
import { MessageSquare, Brain, CheckCircle2, Smile, Zap, Users2 } from 'lucide-react';

export const Strengths: React.FC = () => {
  const getStrengthIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-[#0D9488]" />;
      case 'Brain':
        return <Brain className="w-6 h-6 text-[#0F172A]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-[#0D9488]" />;
      case 'Smile':
        return <Smile className="w-6 h-6 text-[#0F172A]" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#0D9488]" />;
      case 'Users2':
        return <Users2 className="w-6 h-6 text-[#0F172A]" />;
      default:
        return <CheckCircle2 className="w-6 h-6 text-[#0D9488]" />;
    }
  };

  return (
    <section id="strengths" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-[#F8FAFC] px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Personal & Work Qualities
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            Strengths & Attributes
          </h2>
          <p className="font-inter text-[#475569] mt-2 text-base">
            Key professional traits and interpersonal qualities verified in resume credentials.
          </p>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 6 Strength Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengthsList.map((item) => (
            <div
              key={item.id}
              className="bg-[#F8FAFC] rounded-[16px] border border-[#DCE4E8] p-6 shadow-2xs hover:border-[#14B8A6] hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-[12px] bg-white border border-[#DCE4E8] flex items-center justify-center mb-4 group-hover:bg-[#0F766E] [&>svg]:group-hover:text-white transition-all">
                {getStrengthIcon(item.iconName)}
              </div>

              <h3 className="font-poppins text-lg font-bold text-[#0F172A] mb-2">
                {item.title}
              </h3>

              <p className="font-inter text-[#475569] text-sm leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
