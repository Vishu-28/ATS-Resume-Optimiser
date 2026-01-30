
import React, { useState } from 'react';
import { ResumeData, Experience, Education, Project, Certification, Achievement } from '../types';
import { GeminiService } from '../services/geminiService';

interface EditorProps {
  data: ResumeData;
  onChange: (newData: ResumeData) => void;
}

const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const [enhancingId, setEnhancingId] = useState<string | null>(null);

  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const toggleSection = (section: string) => {
    const isHidden = data.hiddenSections.includes(section);
    if (isHidden) {
      updateField('hiddenSections', data.hiddenSections.filter(s => s !== section));
    } else {
      updateField('hiddenSections', [...data.hiddenSections, section]);
    }
  };

  const isHidden = (section: string) => data.hiddenSections.includes(section);

  const handleEnhance = async (text: string, context: string, id: string, collection?: keyof ResumeData, field?: string) => {
    if (!text.trim()) return;
    setEnhancingId(id);
    try {
      const gemini = new GeminiService();
      const enhanced = await gemini.enhanceContent(text, context);
      
      if (!collection) {
        updateField('summary', enhanced);
      } else {
        const items = (data[collection] as any[]).map(item => 
          item.id === id ? { ...item, [field!]: enhanced } : item
        );
        updateField(collection, items);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to enhance text.");
    } finally {
      setEnhancingId(null);
    }
  };

  const updateItem = (collection: keyof ResumeData, id: string, field: string, value: string) => {
    const items = (data[collection] as any[]).map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    updateField(collection, items);
  };

  const addItem = (collection: keyof ResumeData, template: any) => {
    const newId = Math.random().toString(36).substr(2, 9);
    updateField(collection, [...(data[collection] as any[]), { ...template, id: newId }]);
  };

  const removeItem = (collection: keyof ResumeData, id: string) => {
    updateField(collection, (data[collection] as any[]).filter(item => item.id !== id));
  };

  const SectionHeader = ({ title, icon, sectionKey, onAdd, addLabel }: { title: string, icon: string, sectionKey: string, onAdd?: () => void, addLabel?: string }) => (
    <div className="flex flex-col mb-4 border-b border-slate-100 pb-2">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
          <i className={`${icon} text-blue-600`}></i> {title}
        </h3>
        <label className="flex items-center gap-2 cursor-pointer bg-slate-100 px-2 py-1 rounded-md">
          <input 
            type="checkbox" 
            checked={isHidden(sectionKey)} 
            onChange={() => toggleSection(sectionKey)}
            className="w-3 h-3 rounded border-slate-300 text-blue-600"
          />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">N/A (Skip)</span>
        </label>
      </div>
      {!isHidden(sectionKey) && onAdd && (
        <button 
          onClick={onAdd}
          className="mt-2 w-full py-1.5 border border-dashed border-blue-200 text-blue-600 rounded text-[10px] font-black uppercase hover:bg-blue-50 transition-colors"
        >
          <i className="fa-solid fa-plus mr-1"></i> {addLabel || `Add ${title}`}
        </button>
      )}
    </div>
  );

  const EnhanceButton = ({ text, context, id, collection, field }: { text: string, context: string, id: string, collection?: keyof ResumeData, field?: string }) => (
    <button 
      disabled={enhancingId === id || !text.trim()}
      onClick={() => handleEnhance(text, context, id, collection, field)}
      className="absolute bottom-2 right-2 text-[9px] font-black uppercase bg-white/90 px-2 py-1 rounded border border-blue-200 text-blue-600 shadow-sm hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
    >
      {enhancingId === id ? <i className="fa-solid fa-spinner animate-spin mr-1"></i> : <i className="fa-solid fa-wand-magic-sparkles mr-1"></i>}
      AI Enhance
    </button>
  );

  return (
    <div className="space-y-10 p-6 bg-white rounded-xl border border-slate-200 shadow-sm h-full overflow-y-auto custom-scrollbar">
      {/* Personal Info */}
      <section>
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
          <i className="fa-solid fa-user-tie text-blue-600"></i> Personal Info
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Full Name</label>
            <input className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-sm" placeholder="John Doe" value={data.fullName} onChange={(e) => updateField('fullName', e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Email</label>
            <input className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none text-sm" placeholder="john@example.com" value={data.email} onChange={(e) => updateField('email', e.target.value)} />
          </div>
        </div>
      </section>

      {/* Summary */}
      <section>
        <SectionHeader title="Professional Summary" icon="fa-solid fa-pen-nib" sectionKey="summary" />
        {!isHidden('summary') && (
          <div className="relative group">
            <textarea 
              rows={4}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none resize-none text-sm focus:ring-1 focus:ring-blue-500 transition-all"
              value={data.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="Tell us about yourself..."
            />
            <EnhanceButton text={data.summary} context="Summary" id="summary_root" />
          </div>
        )}
      </section>

      {/* Experience */}
      <section>
        <SectionHeader 
          title="Experience" 
          icon="fa-solid fa-briefcase" 
          sectionKey="experience" 
          onAdd={() => addItem('experience', { company: '', role: '', period: '', description: '' })}
          addLabel="Add Experience"
        />
        {!isHidden('experience') && data.experience.map((exp) => (
          <div key={exp.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative mb-4 group shadow-sm">
            <button onClick={() => removeItem('experience', exp.id)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"><i className="fa-solid fa-xmark"></i></button>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="Company" className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 bg-white" value={exp.company} onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} />
              <input placeholder="Role" className="px-3 py-1.5 text-sm rounded-lg border border-slate-200 bg-white" value={exp.role} onChange={(e) => updateItem('experience', exp.id, 'role', e.target.value)} />
            </div>
            <div className="relative">
              <textarea placeholder="Describe your impact..." className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 h-24 resize-none bg-white" value={exp.description} onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)} />
              <EnhanceButton text={exp.description} context="Work Experience" id={exp.id} collection="experience" field="description" />
            </div>
          </div>
        ))}
      </section>

      {/* Education */}
      <section>
        <SectionHeader 
          title="Education" 
          icon="fa-solid fa-graduation-cap" 
          sectionKey="education" 
          onAdd={() => addItem('education', { school: '', degree: '', period: '' })}
          addLabel="Add Education"
        />
        {!isHidden('education') && data.education.map((edu) => (
          <div key={edu.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative mb-4 group shadow-sm">
            <button onClick={() => removeItem('education', edu.id)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"><i className="fa-solid fa-xmark"></i></button>
            <input placeholder="University / School" className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 mb-2 bg-white" value={edu.school} onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Degree / Course" className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white" value={edu.degree} onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)} />
              <input placeholder="Dates" className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white" value={edu.period} onChange={(e) => updateItem('education', edu.id, 'period', e.target.value)} />
            </div>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section>
        <SectionHeader 
          title="Projects" 
          icon="fa-solid fa-laptop-code" 
          sectionKey="projects" 
          onAdd={() => addItem('projects', { name: '', description: '', link: '' })}
          addLabel="Add Project"
        />
        {!isHidden('projects') && data.projects.map((proj) => (
          <div key={proj.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative mb-4 group shadow-sm">
            <button onClick={() => removeItem('projects', proj.id)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"><i className="fa-solid fa-xmark"></i></button>
            <input placeholder="Project Name" className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 mb-2 bg-white" value={proj.name} onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)} />
            <div className="relative">
              <textarea placeholder="Tell us what you built..." className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 h-20 resize-none bg-white" value={proj.description} onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)} />
              <EnhanceButton text={proj.description} context="Project" id={proj.id} collection="projects" field="description" />
            </div>
          </div>
        ))}
      </section>

      {/* Certifications */}
      <section>
        <SectionHeader 
          title="Certifications" 
          icon="fa-solid fa-certificate" 
          sectionKey="certifications" 
          onAdd={() => addItem('certifications', { name: '', issuer: '', year: '', description: '' })}
          addLabel="Add Certificate"
        />
        {!isHidden('certifications') && data.certifications.map((cert) => (
          <div key={cert.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative mb-4 group shadow-sm">
            <button onClick={() => removeItem('certifications', cert.id)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"><i className="fa-solid fa-xmark"></i></button>
            <input placeholder="Certification Title" className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 mb-2 bg-white" value={cert.name} onChange={(e) => updateItem('certifications', cert.id, 'name', e.target.value)} />
            <div className="grid grid-cols-2 gap-3 mb-2">
              <input placeholder="Issuer" className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white" value={cert.issuer} onChange={(e) => updateItem('certifications', cert.id, 'issuer', e.target.value)} />
              <input placeholder="Year" className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white" value={cert.year} onChange={(e) => updateItem('certifications', cert.id, 'year', e.target.value)} />
            </div>
            <div className="relative">
              <textarea placeholder="Briefly describe what you learned..." className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 h-16 resize-none bg-white" value={cert.description || ''} onChange={(e) => updateItem('certifications', cert.id, 'description', e.target.value)} />
              <EnhanceButton text={cert.description || ''} context="Certification" id={cert.id} collection="certifications" field="description" />
            </div>
          </div>
        ))}
      </section>

      {/* Achievements */}
      <section>
        <SectionHeader 
          title="Achievements" 
          icon="fa-solid fa-trophy" 
          sectionKey="achievements" 
          onAdd={() => addItem('achievements', { title: '', description: '' })}
          addLabel="Add Achievement"
        />
        {!isHidden('achievements') && data.achievements.map((ach) => (
          <div key={ach.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 relative mb-4 group shadow-sm">
            <button onClick={() => removeItem('achievements', ach.id)} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-all shadow-md"><i className="fa-solid fa-xmark"></i></button>
            <input placeholder="Achievement Title" className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 mb-2 bg-white" value={ach.title} onChange={(e) => updateItem('achievements', ach.id, 'title', e.target.value)} />
            <div className="relative">
              <textarea placeholder="What did you win or accomplish?" className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 h-20 resize-none bg-white" value={ach.description} onChange={(e) => updateItem('achievements', ach.id, 'description', e.target.value)} />
              <EnhanceButton text={ach.description} context="Achievement" id={ach.id} collection="achievements" field="description" />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Editor;
