import React, { useState } from 'react';
import { FileCheck2, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const ClauseGuardPreview: React.FC = () => {
  const [view, setView] = useState<'CLAUSES' | 'MATCH' | 'REPORT'>('CLAUSES');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-sans shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 border border-indigo-200">
            <FileCheck2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">ClauseGuard AI Workspace</span>
        </div>
        <div className="flex gap-1.5">
          {(['CLAUSES', 'MATCH', 'REPORT'] as const).map((tab) => (
            <button
              key={tab}
              onClick={(e) => { e.stopPropagation(); setView(tab); }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                view === tab
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-800 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-4 text-left space-y-2.5 shadow-sm">
        {view === 'CLAUSES' && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold text-indigo-700">EXTRACTED TENDER REQUIREMENTS</div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
              <span>ISO 9001 Certification Clause</span>
              <span className="text-[10px] font-mono font-bold text-indigo-700">Page 14</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
              <span>Annual Turnover Eligibility</span>
              <span className="text-[10px] font-mono font-bold text-indigo-700">Page 19</span>
            </div>
          </div>
        )}

        {view === 'MATCH' && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold text-emerald-700">EVIDENCE VAULT MATCHING</div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
              <span className="flex items-center gap-1.5 text-emerald-900 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> GST & Registration Proof
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-700">MATCHED</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs">
              <span className="flex items-center gap-1.5 text-amber-900 font-medium">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" /> Expired Experience Cert
              </span>
              <span className="text-[10px] font-mono font-bold text-amber-700">REVIEW</span>
            </div>
          </div>
        )}

        {view === 'REPORT' && (
          <div className="space-y-2">
            <div className="text-[10px] font-mono font-bold text-sky-700">GROUNDED COPILOT & AUDIT</div>
            <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200 text-xs text-slate-700">
              Answers grounded in PDF page citations with exportable Bid Readiness PDF Report.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
