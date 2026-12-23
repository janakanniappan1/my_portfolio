import React, { useState } from 'react';
import { Camera, FileSpreadsheet, ScanText } from 'lucide-react';

export const PackCheckPreview: React.FC = () => {
  const [step, setStep] = useState<'CAPTURE' | 'OCR' | 'EXCEL'>('CAPTURE');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-sans shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200">
            <ScanText className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">PackCheck AI Pipeline</span>
        </div>
        <div className="flex gap-1.5">
          {(['CAPTURE', 'OCR', 'EXCEL'] as const).map((tab) => (
            <button
              key={tab}
              onClick={(e) => { e.stopPropagation(); setStep(tab); }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                step === tab
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-4 text-left space-y-2.5 shadow-sm">
        {step === 'CAPTURE' && (
          <>
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-sky-700">
              <Camera className="w-3.5 h-3.5" />
              <span>01. CAMERAX LABEL CAPTURE</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-mono space-y-1">
              <div>Product: Packaged Food Label</div>
              <div className="text-[11px] text-slate-500">Captured via Android CameraX → Sent over Wi-Fi to FastAPI</div>
            </div>
          </>
        )}

        {step === 'OCR' && (
          <>
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-indigo-700">
              <ScanText className="w-3.5 h-3.5" />
              <span>02. PADDLEOCR EXTRACTION</span>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200 text-[11px] text-slate-800 font-mono space-y-1">
              <div>MRP: Rs. 45.00 | Net Wt: 150g</div>
              <div>FSSAI Lic: 10012011000123</div>
              <div className="text-indigo-700 font-bold">Status: Fields Extracted</div>
            </div>
          </>
        )}

        {step === 'EXCEL' && (
          <>
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-emerald-700">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>03. EXCEL WORKBOOK EXPORT</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                product_details.xlsx
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                processing_logs.xlsx
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
