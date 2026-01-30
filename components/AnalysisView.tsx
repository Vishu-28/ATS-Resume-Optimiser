
import React from 'react';
import { OptimizationResult } from '../types';

interface AnalysisViewProps {
  result: OptimizationResult;
  onApply: (suggestion: string, section: string) => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onApply }) => {
  const getScoreColor = (score: number) => {
    if (score > 80) return 'text-green-600';
    if (score > 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score > 80) return 'bg-green-100';
    if (score > 60) return 'bg-amber-100';
    return 'bg-red-100';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">AI Optimization Report</h2>
          <p className="text-slate-500">Based on standard Applicant Tracking System (ATS) benchmarks</p>
        </div>
        <div className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-inner ${getScoreBg(result.atsScore)}`}>
          <span className={`text-2xl font-black ${getScoreColor(result.atsScore)}`}>{result.atsScore}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase">Score</span>
        </div>
      </div>

      <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
        <h4 className="text-sm font-bold text-blue-800 uppercase mb-2 flex items-center gap-2">
          <i className="fa-solid fa-lightbulb"></i> Executive Summary
        </h4>
        <p className="text-blue-900 text-sm leading-relaxed">{result.overallFeedback}</p>
      </div>

      <div className="mb-8">
        <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Specific Improvements</h4>
        <div className="space-y-4">
          {result.edits.map((edit, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-200 group hover:border-blue-300 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-black px-2 py-0.5 bg-blue-100 text-blue-700 rounded uppercase">{edit.section}</span>
                <button 
                  onClick={() => onApply(edit.suggestion, edit.section)}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Apply Suggestion
                </button>
              </div>
              <div className="mb-3">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Original</p>
                <p className="text-sm text-slate-500 line-through italic">{edit.original}</p>
              </div>
              <div className="mb-3">
                <p className="text-xs font-bold text-blue-600 uppercase mb-1">Suggested</p>
                <p className="text-sm text-slate-800 font-medium">{edit.suggestion}</p>
              </div>
              <p className="text-xs text-slate-400 italic bg-white p-2 rounded border border-slate-100">
                <i className="fa-solid fa-circle-info mr-1"></i> Why: {edit.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {result.keywordGaps.length > 0 && (
        <div>
          <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Missing Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {result.keywordGaps.map((kw, idx) => (
              <span key={idx} className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-100">
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisView;
