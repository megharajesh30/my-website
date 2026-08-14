import React from 'react';
import { projectsList } from '../data/portfolioData';
import { FolderGit2, CheckCircle } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-[#F8FAFC] border-y border-[#DCE4E8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-inter text-xs font-bold uppercase tracking-widest text-[#0D9488] bg-white px-3.5 py-1.5 rounded-[20px] border border-[#DCE4E8]">
            Academic & Practical Projects
          </span>
          <h2 className="font-poppins text-3xl sm:text-[32px] font-bold text-[#0F172A] mt-3 tracking-tight">
            Featured Projects
          </h2>
          <p className="font-inter text-[#475569] mt-2 text-base">
            Sample applications and database implementations built during BCA coursework.
          </p>
          <div className="w-16 h-1 bg-[#0D9488] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectsList.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-[16px] border border-[#DCE4E8] p-6 sm:p-8 shadow-2xs hover:shadow-xl hover:border-[#14B8A6] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-[12px] bg-[#F8FAFC] border border-[#DCE4E8] text-[#0D9488] flex items-center justify-center group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <span className="font-inter text-xs font-semibold px-2.5 py-1 rounded-[20px] bg-[#F8FAFC] text-[#0F172A] border border-[#DCE4E8]">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-poppins text-xl font-bold text-[#0F172A] mb-2">
                  {project.title}
                </h3>

                <p className="font-inter text-[#475569] text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="space-y-2 mb-6">
                  <span className="font-inter text-xs font-bold uppercase tracking-wider text-[#0F172A]/70 block">
                    Key Features
                  </span>
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 font-inter text-xs text-[#475569]">
                      <CheckCircle className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="pt-4 border-t border-[#DCE4E8] flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="font-inter text-xs font-semibold px-2.5 py-1 rounded-[20px] bg-[#F8FAFC] text-[#0F172A] border border-[#DCE4E8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

