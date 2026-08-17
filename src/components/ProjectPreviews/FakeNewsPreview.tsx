import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, ShieldAlert } from 'lucide-react';

export const FakeNewsPreview: React.FC = () => {
  const sampleHeadlines = [
    {
      id: 1,
      headline: "AI Breakthrough: Researchers train zero-shot model with 99% logic accuracy on complex math.",
      score: 94,
      status: "VERIFIED REAL",
      bias: "Minimal Bias (0.12)",
      phrases: ["Peer-reviewed laboratory benchmark", "Standard open dataset"]
    },
    {
      id: 2,
      headline: "SHOCKING SECRET! Drinking this ingredient cures all diseases overnight doctors don't want you to know!",
      score: 12,
      status: "HIGH MISINFORMATION",
      bias: "High Sensationalism (0.94)",
      phrases: ["SHOCKING SECRET!", "Cures all diseases overnight", "Doctors don't want you to know"]
    }
  ];

  const [selectedSample, setSelectedSample] = useState(0);

  const current = sampleHeadlines[selectedSample];

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-mono shadow-sm">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-purple-600" />
          <span className="text-xs font-bold text-slate-800 tracking-wider">NLP Misinformation Classifier</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setSelectedSample(0); }}
            className={`px-3 py-1 rounded-xl text-[10px] font-bold border transition-all ${
              selectedSample === 0 ? 'bg-emerald-100 border-emerald-300 text-emerald-800 shadow-sm' : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            Sample A (Real)
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSelectedSample(1); }}
            className={`px-3 py-1 rounded-xl text-[10px] font-bold border transition-all ${
              selectedSample === 1 ? 'bg-rose-100 border-rose-300 text-rose-800 shadow-sm' : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            Sample B (Fake)
          </button>
        </div>
      </div>

      {/* Input Article Simulation */}
      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-left shadow-sm">
        <div className="text-[10px] text-slate-400 font-bold mb-1">ANALYZED ARTICLE HEADLINE</div>
        <div className="text-xs font-medium text-slate-900 italic">
          "{current.headline}"
        </div>
      </div>

      {/* Credibility Gauge & Linguistic Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Gauge Box */}
        <div className={`p-4 rounded-2xl border flex flex-col justify-between shadow-sm ${
          current.score > 50
            ? 'bg-emerald-50/80 border-emerald-200'
            : 'bg-rose-50/80 border-rose-200'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500">CREDIBILITY SCORE</span>
            {current.score > 50 ? (
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            )}
          </div>
          
          <div className="my-2 flex items-baseline gap-2">
            <span className={`text-3xl font-extrabold ${current.score > 50 ? 'text-emerald-700' : 'text-rose-700'}`}>
              {current.score}%
            </span>
            <span className="text-xs font-bold text-slate-800">{current.status}</span>
          </div>

          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                current.score > 50 ? 'bg-emerald-600' : 'bg-rose-500'
              }`}
              style={{ width: `${current.score}%` }}
            />
          </div>
        </div>

        {/* Phrases Flagged */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between text-left shadow-sm">
          <div className="text-[10px] text-slate-400 font-bold mb-1">LINGUISTIC PATTERNS DETECTED</div>
          <div className="space-y-1.5">
            <div className="text-[11px] text-indigo-700 font-bold">{current.bias}</div>
            <div className="flex flex-wrap gap-1">
              {current.phrases.map((phrase, idx) => (
                <span
                  key={idx}
                  className={`text-[9px] px-2 py-0.5 rounded-md font-medium ${
                    current.score > 50 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {phrase}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
