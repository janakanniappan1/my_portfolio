import React, { useState, useEffect } from 'react';
import { Camera, Eye, Cpu, FileCheck, Play, RefreshCw, FileText } from 'lucide-react';

export const OCRPreview: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const pipelineStages = [
    { id: 0, name: 'CAMERA / IMAGE', desc: 'Raw document capture', icon: Camera, status: 'Ingesting' },
    { id: 1, name: 'PREPROCESSING', desc: 'OpenCV deskew & thresholding', icon: Eye, status: 'Filtering' },
    { id: 2, name: 'TEXT DETECTION', desc: 'PaddleOCR segment isolation', icon: Eye, status: 'Segmenting' },
    { id: 3, name: 'CRNN MODEL', desc: 'Sequential character extraction', icon: Cpu, status: 'Predicting' },
    { id: 4, name: 'CTC DECODING', desc: 'Loss alignment & decoding', icon: Cpu, status: 'Decoding' },
    { id: 5, name: 'DIGITAL JSON', desc: 'Structured machine output', icon: FileCheck, status: 'Complete' },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % pipelineStages.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [isPlaying, pipelineStages.length]);

  return (
    <div className="w-full rounded-3xl bg-slate-50/90 border border-slate-200/90 p-4 sm:p-6 flex flex-col gap-4 font-mono shadow-sm">
      {/* Header Controls */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-bold text-slate-800 tracking-wider">CRNN + CTC Vision Pipeline</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(!isPlaying);
          }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] text-slate-700 hover:text-slate-900 shadow-sm"
        >
          {isPlaying ? <RefreshCw className="w-3 h-3 animate-spin text-indigo-600" /> : <Play className="w-3 h-3 text-emerald-600" />}
          <span className="font-bold">{isPlaying ? 'Live Simulating' : 'Paused'}</span>
        </button>
      </div>

      {/* Interactive Horizontal Pipeline Steps */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {pipelineStages.map((stage) => {
          const Icon = stage.icon;
          const isActive = activeStep === stage.id;
          const isPassed = activeStep > stage.id;
          return (
            <button
              key={stage.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveStep(stage.id);
                setIsPlaying(false);
              }}
              className={`p-2.5 rounded-2xl border text-left flex flex-col justify-between transition-all relative ${
                isActive
                  ? 'bg-gradient-to-b from-indigo-600 to-indigo-700 border-indigo-700 text-white shadow-md shadow-indigo-500/20 scale-105 z-10'
                  : isPassed
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] font-bold">0{stage.id + 1}</span>
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white animate-pulse' : 'text-slate-400'}`} />
              </div>
              <div className={`text-[9px] font-bold truncate ${isActive ? 'text-white' : 'text-slate-700'}`}>
                {stage.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Pipeline Output Stage Display */}
      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="p-2.5 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">ACTIVE STAGE</div>
            <div className="text-xs font-bold text-slate-800">{pipelineStages[activeStep].name} — {pipelineStages[activeStep].desc}</div>
          </div>
        </div>

        <div className="w-full sm:w-auto px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-mono flex items-center justify-between sm:justify-start gap-2">
          <span className="text-slate-500">Output:</span>
          <span className="text-emerald-700 font-bold">"Neural OCR Accuracy 98.4%"</span>
        </div>
      </div>
    </div>
  );
};
