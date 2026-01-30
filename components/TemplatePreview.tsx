
import React from 'react';
import { ResumeData, ResumeTemplate } from '../types';

interface TemplatePreviewProps {
  data: ResumeData;
  template: ResumeTemplate;
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ data, template }) => {
  const isHidden = (key: string) => data.hiddenSections.includes(key);

  const Section = ({ title, children, sectionKey, accentColor = 'blue-600' }: { title: string, children: React.ReactNode, sectionKey: string, accentColor?: string }) => {
    if (isHidden(sectionKey)) return null;
    return (
      <section className="mb-8">
        <h2 className={`text-lg font-bold text-${accentColor} uppercase tracking-widest mb-3 border-b-2 border-slate-100 pb-1 flex items-center`}>
          <span className="flex-1">{title}</span>
        </h2>
        {children}
      </section>
    );
  };

  const modernView = (
    <div id="resume-to-print" className="bg-white p-12 min-h-[1056px] shadow-2xl w-full max-w-[850px] mx-auto text-slate-800 border border-slate-200">
      <header className="border-b-4 border-blue-600 pb-8 mb-10 text-center">
        <h1 className="text-5xl font-black text-slate-900 tracking-tight uppercase mb-4">{data.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-slate-500 uppercase tracking-widest">
          {data.email && <span className="flex items-center gap-2"><i className="fa-solid fa-envelope text-blue-600"></i> {data.email}</span>}
          {data.phone && <span className="flex items-center gap-2"><i className="fa-solid fa-phone text-blue-600"></i> {data.phone}</span>}
          {data.location && <span className="flex items-center gap-2"><i className="fa-solid fa-location-dot text-blue-600"></i> {data.location}</span>}
        </div>
      </header>
      
      <Section title="Professional Summary" sectionKey="summary">
        <p className="leading-relaxed text-slate-700 italic">{data.summary || 'Expert professional with a focus on...'}</p>
      </Section>

      <Section title="Professional Experience" sectionKey="experience">
        <div className="space-y-8">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-xl font-black text-slate-900">{exp.role || 'Position Title'}</h3>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">{exp.period || 'Year - Present'}</span>
              </div>
              <p className="text-blue-600 font-black mb-3 flex items-center gap-2"><i className="fa-solid fa-building text-[10px]"></i> {exp.company || 'Company Name'}</p>
              <p className="text-slate-600 leading-relaxed whitespace-pre-wrap pl-4 border-l-2 border-slate-100">{exp.description || 'Describe your achievements...'}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Selected Projects" sectionKey="projects">
        <div className="space-y-6">
          {data.projects.map((p) => (
            <div key={p.id}>
              <h3 className="font-black text-slate-900 flex items-center gap-2"><i className="fa-solid fa-code text-blue-600 text-xs"></i> {p.name || 'Project Name'}</h3>
              <p className="text-sm text-slate-600 leading-relaxed pl-6">{p.description || 'Project details...'}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education" sectionKey="education">
        <div className="space-y-4">
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-start">
              <div>
                <h3 className="font-black text-slate-900">{edu.school || 'University Name'}</h3>
                <p className="text-slate-600 font-medium">{edu.degree || 'B.S. in Something'}</p>
              </div>
              <span className="text-sm font-bold text-slate-400">{edu.period || 'Year'}</span>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid grid-cols-2 gap-8">
        <Section title="Certifications" sectionKey="certifications">
          <div className="space-y-3">
            {data.certifications.map((c) => (
              <div key={c.id}>
                <h3 className="font-bold text-sm text-slate-900">{c.name || 'Cert Title'}</h3>
                <p className="text-[11px] text-slate-500 font-bold uppercase">{c.issuer} | {c.year}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Achievements" sectionKey="achievements">
          <div className="space-y-3">
            {data.achievements.map((a) => (
              <div key={a.id}>
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2"><i className="fa-solid fa-award text-amber-500 text-xs"></i> {a.title || 'Award Name'}</h3>
                <p className="text-[11px] text-slate-600 pl-4">{a.description || 'Accomplishment summary...'}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );

  const executiveView = (
    <div id="resume-to-print" className="bg-white p-16 min-h-[1056px] shadow-2xl w-full max-w-[850px] mx-auto text-slate-900 font-serif border-t-8 border-slate-900">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black mb-4 tracking-tighter">{data.fullName || 'YOUR NAME'}</h1>
        <div className="flex justify-center gap-6 text-[11px] font-sans font-black text-slate-500 uppercase tracking-widest border-y border-slate-100 py-3">
          <span>{data.email}</span>
          <span>•</span>
          <span>{data.phone}</span>
          <span>•</span>
          <span>{data.location}</span>
        </div>
      </div>

      <div className="font-sans">
        <Section title="Core Competencies" sectionKey="summary" accentColor="slate-900">
          <p className="text-lg leading-relaxed text-slate-700 italic border-l-4 border-slate-200 pl-6 py-2">{data.summary}</p>
        </Section>

        <Section title="Career Trajectory" sectionKey="experience" accentColor="slate-900">
          <div className="space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-black uppercase tracking-tight">{exp.company}</h3>
                  <span className="text-sm font-black text-slate-400">{exp.period}</span>
                </div>
                <h4 className="text-slate-600 font-bold mb-3 italic">{exp.role}</h4>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-7">
            <Section title="Academic History" sectionKey="education" accentColor="slate-900">
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <h3 className="font-black text-sm uppercase">{edu.school}</h3>
                  <p className="text-xs text-slate-600">{edu.degree} • {edu.period}</p>
                </div>
              ))}
            </Section>
            <Section title="Notable Projects" sectionKey="projects" accentColor="slate-900">
              {data.projects.map((p) => (
                <div key={p.id} className="mb-4">
                  <h3 className="font-black text-sm uppercase">{p.name}</h3>
                  <p className="text-xs text-slate-600 leading-snug">{p.description}</p>
                </div>
              ))}
            </Section>
          </div>
          <div className="col-span-5">
            <Section title="Credentials" sectionKey="certifications" accentColor="slate-900">
               {data.certifications.map((c) => (
                <div key={c.id} className="mb-3">
                  <h3 className="font-black text-[11px] uppercase tracking-tighter">{c.name}</h3>
                  <p className="text-[10px] text-slate-500 font-bold">{c.issuer} | {c.year}</p>
                </div>
              ))}
            </Section>
            <Section title="Distinctions" sectionKey="achievements" accentColor="slate-900">
               {data.achievements.map((a) => (
                <div key={a.id} className="mb-3">
                  <h3 className="font-black text-[11px] uppercase tracking-tighter">{a.title}</h3>
                  <p className="text-[10px] text-slate-600 italic">{a.description}</p>
                </div>
              ))}
            </Section>
          </div>
        </div>
      </div>
    </div>
  );

  const minimalView = (
    <div id="resume-to-print" className="bg-white p-14 min-h-[1056px] shadow-lg w-full max-w-[850px] mx-auto text-slate-700 font-light border-l border-r border-slate-100">
      <div className="mb-16">
        <h1 className="text-4xl font-extralight text-slate-900 mb-4 tracking-tighter">{data.fullName || 'NAME'}</h1>
        <p className="text-[11px] text-slate-400 font-medium uppercase tracking-[0.2em]">{data.email} — {data.phone} — {data.location}</p>
      </div>

      <div className="space-y-12">
        <Section title="Profile" sectionKey="summary" accentColor="slate-400">
          <p className="text-lg leading-relaxed text-slate-500 max-w-2xl">{data.summary}</p>
        </Section>

        <Section title="Experience" sectionKey="experience" accentColor="slate-400">
          <div className="space-y-10">
            {data.experience.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-6">
                <div className="col-span-1">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{exp.period}</span>
                </div>
                <div className="col-span-3">
                  <h3 className="font-black text-slate-900 mb-1">{exp.role}</h3>
                  <p className="text-xs font-bold text-slate-400 mb-4 tracking-wide">{exp.company}</p>
                  <p className="text-sm leading-relaxed text-slate-600">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education & More" sectionKey="education" accentColor="slate-400">
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Education</h4>
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-sm text-slate-800">{edu.school}</h3>
                  <p className="text-xs text-slate-400">{edu.degree} / {edu.period}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {!isHidden('projects') && (
                <>
                  <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Selected Works</h4>
                  {data.projects.slice(0, 3).map((p) => (
                    <div key={p.id}>
                      <h3 className="font-bold text-sm text-slate-800">{p.name}</h3>
                      <p className="text-xs text-slate-400 truncate">{p.description}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </Section>
      </div>
    </div>
  );

  if (template === 'executive') return executiveView;
  if (template === 'minimal') return minimalView;
  return modernView;
};

export default TemplatePreview;
