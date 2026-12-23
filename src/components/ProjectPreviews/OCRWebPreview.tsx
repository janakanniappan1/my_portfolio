import React, { useState } from 'react';
import { FileText, Download } from 'lucide-react';

export const OCRWebPreview: React.FC = () => {
  const [mode, setMode] = useState<'UPLOAD' | 'EXPORT'>('UPLOAD');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-sans shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700 border border-purple-200">
            <FileText className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">Web OCR Text Extractor</span>
        </div>
        <div className="flex gap-1.5">
          {(['UPLOAD', 'EXPORT'] as const).map((m) => (
            <button
              key={m}
              onClick={(e) => { e.stopPropagation(); setMode(m); }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                mode === m
                  ? 'bg-purple-100 border-purple-300 text-purple-800 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-4 text-left space-y-2.5 shadow-sm">
        {mode === 'UPLOAD' ? (
          <div className="p-3 rounded-xl bg-purple-50/60 border border-purple-200 text-xs text-slate-700 font-mono">
            Image Upload / Webcam → PaddleOCR + CRNN → Qwen2.5:7b Text Correction
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <span>View extracted text & download</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-purple-700">
              <Download className="w-3.5 h-3.5" /> .TXT / .JSON
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
