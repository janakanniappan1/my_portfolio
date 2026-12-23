import React, { useState } from 'react';
import { Globe, Layers } from 'lucide-react';

export const SentinelPreview: React.FC = () => {
  const [layer, setLayer] = useState<'SAR' | 'NDWI' | 'COMPARE'>('SAR');

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-sans shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-100 text-sky-700 border border-sky-200">
            <Globe className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-800 tracking-wider">SENTINEL Earth Observation</span>
        </div>
        <div className="flex gap-1.5">
          {(['SAR', 'NDWI', 'COMPARE'] as const).map((tab) => (
            <button
              key={tab}
              onClick={(e) => { e.stopPropagation(); setLayer(tab); }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                layer === tab
                  ? 'bg-sky-100 border-sky-300 text-sky-800 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-700 p-4 text-left space-y-2.5 shadow-sm text-white">
        <div className="flex items-center justify-between text-[10px] font-mono text-sky-300">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Copernicus Sentinel-1 / Sentinel-2
          </span>
          <span>10m–20m</span>
        </div>
        {layer === 'SAR' && (
          <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 text-xs text-slate-200">
            Sentinel-1 C-SAR (VV/VH Backscatter): All-weather flood inundation & terrain monitoring.
          </div>
        )}
        {layer === 'NDWI' && (
          <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 text-xs text-slate-200">
            Sentinel-2 Multispectral Indices: RGB, False Color, NDVI vegetation & NDWI surface water.
          </div>
        )}
        {layer === 'COMPARE' && (
          <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 text-xs text-slate-200">
            Dual-temporal Before / After change detection on interactive MapLibre GL canvas.
          </div>
        )}
      </div>
    </div>
  );
};
