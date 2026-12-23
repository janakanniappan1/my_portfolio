import React, { useState } from 'react';
import { BarChart3, Upload } from 'lucide-react';

export const SolarSightPreview: React.FC = () => {
  const [tab, setTab] = useState<'CHARTS' | 'CSV'>('CHARTS');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-sans shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700 border border-amber-200">
            <BarChart3 className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">SolarSight Analytics</span>
        </div>
        <div className="flex gap-1.5">
          {(['CHARTS', 'CSV'] as const).map((t) => (
            <button
              key={t}
              onClick={(e) => { e.stopPropagation(); setTab(t); }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                tab === t
                  ? 'bg-amber-100 border-amber-300 text-amber-800 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-4 text-left space-y-2.5 shadow-sm">
        {tab === 'CHARTS' ? (
          <>
            <div className="text-[10px] font-mono font-bold text-amber-700">SENSOR POWER & IRRADIANCE</div>
            <div className="flex items-end gap-2 h-16 pt-2 px-2 bg-slate-50 rounded-xl border border-slate-200">
              {[35, 58, 82, 95, 76, 48, 65].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-amber-500 to-amber-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-slate-700 flex items-center gap-2.5">
            <Upload className="w-4 h-4 text-amber-600 shrink-0" />
            <span>PapaParse CSV ingestion joining Generation & Weather sensor datasets.</span>
          </div>
        )}
      </div>
    </div>
  );
};
