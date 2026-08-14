import React, { useState } from 'react';
import { technicalSkills, personalInfo } from '../data/portfolioData';
import { Code, Coffee, Database, FileCode, FileSpreadsheet, Terminal, Copy, Check } from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(technicalSkills[0].id);
  const [copied, setCopied] = useState(false);

  const activeSkill = technicalSkills.find((s) => s.id === selectedSkillId) || technicalSkills[0];

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-6 h-6 text-[#0D9488]" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#0F172A]" />;
      case 'Database':
        return <Database className="w-6 h-6 text-[#0D9488]" />;
      case 'FileCode':
        return <FileCode className="w-6 h-6 text-[#0F172A]" />;
      case 'FileSpreadsheet':
        return <FileSpreadsheet className="w-6 h-6 text-[#0D9488]" />;
      default:
        return <Code className="w-6 h-6 text-[#0D9488]" />;
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="skills" className="py-20 bg-white border-y border-[#DCE4E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-[#F8FAFC] px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Technical Competencies
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            Technical Skills
          </h2>
          <p className="font-inter text-[#475569] mt-2 text-base">
            Click any skill card to view detailed proficiency notes and code snippets.
          </p>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 5 Compact Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {technicalSkills.map((skill) => {
            const isSelected = skill.id === selectedSkillId;
            return (
              <button
                key={skill.id}
                onClick={() => setSelectedSkillId(skill.id)}
                className={`text-left p-5 rounded-[16px] border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#F8FAFC] border-[#0D9488] shadow-md ring-2 ring-[#0D9488]/20'
                    : 'bg-white border-[#DCE4E8] hover:bg-[#F8FAFC] hover:border-[#0D9488]/40'
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-[12px] bg-[#F8FAFC] border border-[#DCE4E8] flex items-center justify-center mb-3 shadow-2xs">
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <h3 className="font-poppins font-bold text-[#0F172A] text-base leading-snug">
                    {skill.name}
                  </h3>
                  <span className="font-inter text-xs font-medium text-[#475569] mt-1 block">
                    {skill.category}
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-[#DCE4E8] flex items-center justify-between font-inter text-xs font-semibold">
                  <span className={isSelected ? 'text-[#0D9488] font-bold' : 'text-[#475569]'}>
                    {skill.level}
                  </span>
                  <span className="text-[#0D9488] font-bold">→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Code & Description Showcase Box */}
        {activeSkill && (
          <div className="bg-[#0F172A] rounded-[16px] p-6 sm:p-8 text-white shadow-xl border border-[#DCE4E8]/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#14B8A6]/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              {/* Left Column: Skill Overview */}
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[10px] bg-[#14B8A6]/20 text-[#14B8A6] border border-[#14B8A6]/40 text-xs font-mono font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-[#14B8A6]" />
                  <span>{activeSkill.category}</span>
                </div>

                <h3 className="font-poppins text-2xl font-bold text-white tracking-tight">
                  {activeSkill.name}
                </h3>

                <p className="font-inter text-slate-200 text-sm leading-relaxed font-normal">
                  {activeSkill.description}
                </p>

                <div className="pt-2 text-xs font-mono text-slate-300">
                  Proficiency Level: <span className="text-[#14B8A6] font-bold">{activeSkill.level}</span>
                </div>
              </div>

              {/* Right Column: Code Snippet Preview */}
              <div className="lg:col-span-7 bg-[#0a1324] rounded-[12px] border border-[#DCE4E8]/20 overflow-hidden shadow-inner">
                <div className="px-4 py-2.5 bg-[#070e1b] border-b border-[#DCE4E8]/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#14B8A6]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#0F766E]"></div>
                    <span className="ml-2 text-xs font-mono text-slate-300">
                      {activeSkill.codeSnippet?.language || 'code'}.sample
                    </span>
                  </div>

                  {activeSkill.codeSnippet && (
                    <button
                      onClick={() => handleCopyCode(activeSkill.codeSnippet!.code)}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-mono transition-colors border border-white/20 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <span className="text-white">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="p-4 sm:p-6 overflow-x-auto">
                  <pre className="font-mono text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <code>{activeSkill.codeSnippet?.code || '// Sample snippet'}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Supporting Quote Note */}
        <div className="mt-12 text-center max-w-2xl mx-auto p-4 rounded-[12px] bg-[#F8FAFC] border border-[#DCE4E8] text-sm text-[#0F172A] font-inter font-medium italic">
          "{personalInfo.skillsNote}"
        </div>
      </div>
    </section>
  );
};
