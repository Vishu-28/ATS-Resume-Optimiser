
import React, { useState } from 'react';
import { ResumeData, OptimizationResult, ResumeTemplate } from './types';
import { INITIAL_RESUME_DATA } from './constants';
import { GeminiService } from './services/geminiService';
import Editor from './components/Editor';
import TemplatePreview from './components/TemplatePreview';
import AnalysisView from './components/AnalysisView';

type ViewMode = 'create' | 'ats';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('create');
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [jobDescription, setJobDescription] = useState<string>('');
  const [template, setTemplate] = useState<ResumeTemplate>('modern');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedContent, setUploadedContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunAtsCheck = async () => {
    if (!uploadedContent && viewMode === 'ats') {
      alert("Please upload a file first for ATS checking.");
      return;
    }
    setIsAnalyzing(true);
    setError(null);
    try {
      const gemini = new GeminiService();
      const contentToAnalyze = viewMode === 'ats' ? uploadedContent! : JSON.stringify(resumeData);
      const result = await gemini.optimizeResume(contentToAnalyze, jobDescription);
      setOptimizationResult(result);
    } catch (err: any) {
      console.error(err);
      setError("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setUploadedContent(text);
    };
    reader.readAsText(file);
  };

  const handleApplySuggestion = (suggestion: string, section: string) => {
    const lowerSection = section.toLowerCase();
    if (lowerSection.includes('summary')) {
      setResumeData(prev => ({ ...prev, summary: suggestion }));
    } else if (lowerSection.includes('experience')) {
        setResumeData(prev => {
            const newExp = [...prev.experience];
            if (newExp.length > 0) newExp[0].description = suggestion;
            return { ...prev, experience: newExp };
        });
    } else if (lowerSection.includes('project')) {
        setResumeData(prev => {
            const newProj = [...prev.projects];
            if (newProj.length > 0) newProj[0].description = suggestion;
            return { ...prev, projects: newProj };
        });
    }
    alert(`Suggestion applied to ${section}!`);
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById('resume-to-print');
    if (!element) return;

    setIsDownloading(true);
    
    // @ts-ignore - html2pdf is loaded via CDN
    const html2pdf = window.html2pdf;

    const opt = {
      margin:       0.2,
      filename:     `${resumeData.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-hidden h-screen">
      <nav className="bg-white border-b border-slate-200 px-8 py-3 flex justify-between items-center z-50 flex-shrink-0 no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <i className="fa-solid fa-feather-pointed text-xl"></i>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight leading-none">ResumeAI</h1>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Master Optimizer</span>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setViewMode('create')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'create' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
            <i className="fa-solid fa-paint-brush"></i> Create & Enhance
          </button>
          <button onClick={() => setViewMode('ats')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${viewMode === 'ats' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
            <i className="fa-solid fa-gauge-high"></i> ATS Checker
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-1 rounded">V1.3 STABLE</span>
        </div>
      </nav>

      <main className="flex-1 flex overflow-hidden">
        {viewMode === 'create' ? (
          <div className="flex-1 flex overflow-hidden">
            <div className="w-[450px] border-r border-slate-200 flex flex-col bg-white flex-shrink-0 no-print">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 flex-shrink-0">
                <h2 className="text-xs font-black uppercase tracking-widest text-slate-400">Content Editor</h2>
                <div className="flex gap-1">
                   {['modern', 'executive', 'minimal'].map((t) => (
                    <button key={t} onClick={() => setTemplate(t as ResumeTemplate)} className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold border transition-all ${template === t ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-200 text-slate-400 hover:border-blue-300'}`} title={t}>
                      {t[0].toUpperCase()}
                    </button>
                   ))}
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <Editor data={resumeData} onChange={setResumeData} />
              </div>
            </div>
            <div className="flex-1 bg-slate-100 overflow-y-auto p-12 custom-scrollbar relative">
              <div className="w-full max-w-[900px] mx-auto pb-12 printable-area">
                <div className="flex justify-end mb-4 no-print">
                  <button 
                    onClick={handleDownloadPDF}
                    disabled={isDownloading}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:bg-slate-400 disabled:shadow-none"
                  >
                    {isDownloading ? (
                      <><i className="fa-solid fa-spinner animate-spin"></i> Generating PDF...</>
                    ) : (
                      <><i className="fa-solid fa-download"></i> Download PDF</>
                    )}
                  </button>
                </div>
                <TemplatePreview data={resumeData} template={template} />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex overflow-hidden">
            <div className="w-[450px] border-r border-slate-200 flex flex-col bg-white p-8 gap-8 flex-shrink-0 overflow-y-auto custom-scrollbar no-print">
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-2 tracking-tighter">ATS Intelligence</h2>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Quantify your resume's effectiveness against modern recruitment algorithms.</p>
              </div>

              <div className="space-y-8">
                <div className="group relative border-2 border-dashed border-slate-200 rounded-3xl p-10 transition-all hover:border-blue-400 hover:bg-blue-50/20 flex flex-col items-center text-center">
                  <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".txt,.pdf,.docx" onChange={handleFileUpload} />
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all transform group-hover:scale-110 ${uploadedFileName ? 'bg-green-100 text-green-600 rotate-3 shadow-lg' : 'bg-blue-50 text-blue-600'}`}>
                    <i className={`fa-solid ${uploadedFileName ? 'fa-file-circle-check' : 'fa-upload'} text-2xl`}></i>
                  </div>
                  <h3 className="font-black text-slate-800 break-all px-4">{uploadedFileName || "Drop Resume File"}</h3>
                  <p className="text-xs text-slate-400 mt-2 font-bold uppercase tracking-widest">PDF, DOCX, TXT</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Target Description</label>
                  <textarea className="w-full h-56 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm leading-relaxed" placeholder="Paste the job posting here..." value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
                </div>

                <button onClick={handleRunAtsCheck} disabled={isAnalyzing} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-blue-600 transition-all active:scale-[0.98] disabled:bg-slate-300 disabled:shadow-none flex items-center justify-center gap-4">
                  {isAnalyzing ? <><i className="fa-solid fa-spinner animate-spin"></i> Neural Analysis...</> : <><i className="fa-solid fa-bolt-lightning"></i> Run Diagnosis</>}
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 p-8 overflow-y-auto flex flex-col items-center custom-scrollbar">
              <div className="w-full max-w-[850px] h-full">
                {error && <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl font-bold flex items-center gap-3"><i className="fa-solid fa-triangle-exclamation"></i> {error}</div>}
                {optimizationResult ? <AnalysisView result={optimizationResult} onApply={handleApplySuggestion} /> : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 text-center gap-8 py-20 animate-pulse no-print">
                    <div className="w-24 h-24 rounded-full bg-white border border-slate-200 flex items-center justify-center text-4xl shadow-sm">
                      <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">System Idle</h3>
                      <p className="text-slate-400 max-w-xs mx-auto mt-2 font-medium">Initiate analysis to benchmark your credentials.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-2 px-8 flex justify-between items-center text-[9px] text-slate-400 uppercase font-black tracking-[0.2em] flex-shrink-0 no-print">
        <div className="flex gap-6">
          <span>Build: 2024.03.R1</span>
          <span>Security: TLS 1.3</span>
        </div>
        <div className="flex gap-6">
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></div> System Nominal</span>
          <span>{isAnalyzing ? 'Processing Payload' : 'Listening...'}</span>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.08); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.15); }
      `}</style>
    </div>
  );
};

export default App;
