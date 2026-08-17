import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

interface HistoryItem {
  command: string;
  output: string | React.ReactNode;
}

export const Terminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const logContainerRef = useRef<HTMLDivElement | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'whoami',
      output: (
        <div className="space-y-1 text-sky-300">
          <div>&gt; Jana Kanniappan</div>
          <div>&gt; AI &amp; Machine Learning Undergraduate @ Bannari Amman Institute of Technology (CGPA: 7.92)</div>
          <div>&gt; AI/ML &amp; Java Developer • Available for Freelance Projects</div>
        </div>
      ),
    },
  ]);

  // Only auto-scroll the INNER terminal container, never the window
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = '';

    switch (cmd) {
      case 'whoami':
        output = (
          <div className="space-y-1 text-sky-300">
            <div>&gt; AI &amp; Machine Learning student.</div>
            <div>&gt; Core Java Developer.</div>
            <div>&gt; Available for freelance web development projects.</div>
            <div>&gt; Building intelligent digital experiences.</div>
          </div>
        );
        break;
      case 'freelance':
      case 'services':
      case 'hire':
        output = (
          <div className="space-y-1 text-emerald-300">
            <div className="font-bold text-white">🚀 Freelance Services Available:</div>
            <div>1. Custom Full-Stack Web Applications (React, TypeScript, Supabase)</div>
            <div>2. High-Converting Modern Websites &amp; Landing Pages</div>
            <div>3. AI Model &amp; Computer Vision Integration</div>
            <div className="text-sky-300 pt-1">👉 Direct Email: janak.al24@bitsathy.ac.in</div>
          </div>
        );
        break;
      case 'help':
        output = (
          <div className="space-y-1 text-slate-300">
            <div>Available commands:</div>
            <div className="text-indigo-400 font-bold">whoami, freelance, skills, projects, clear, next --project, contact</div>
          </div>
        );
        break;
      case 'skills':
        output = (
          <div className="text-slate-300">
            Java, Python, C++, C, MySQL, TensorFlow, Keras, OpenCV, PaddleOCR, PyTorch, React, JavaScript, Supabase
          </div>
        );
        break;
      case 'projects':
        output = (
          <div className="space-y-1 text-sky-400">
            <div>01. UniSwap (Campus Marketplace Platform)</div>
            <div>02. Handwritten OCR Digitization (CRNN+CTC Vision Model)</div>
            <div>03. Career Guidance Application (CGA)</div>
            <div>04. Fake News AI Detection (NLP Classifier Engine)</div>
          </div>
        );
        break;
      case 'next --project':
      case 'next':
        output = (
          <div className="flex items-center gap-2 text-emerald-400 font-bold animate-pulse">
            <span>&gt; Ready to build your next website or MVP...</span>
            <span className="w-2 h-4 bg-emerald-400 inline-block animate-ping" />
          </div>
        );
        break;
      case 'contact':
        output = (
          <div className="text-sky-300">
            Email: janak.al24@bitsathy.ac.in | LinkedIn: linkedin.com/in/jana-k-007736359 (Open for Freelance)
          </div>
        );
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        output = (
          <div className="text-rose-400">
            Command not recognized: '{cmd}'. Type 'help' or 'freelance' for options.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: inputVal, output }]);
    setInputVal('');
  };

  return (
    <section className="py-16 px-6 sm:px-8 lg:px-12 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs">
          
          {/* Terminal Window Header Bar */}
          <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/90 shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-amber-500/90 shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-sm" />
              <span className="ml-2 text-slate-400 font-bold">jana@portfolio:~ (freelance ready)</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <TerminalIcon className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-bold">zsh</span>
            </div>
          </div>

          {/* Terminal Log Console with Contained Internal Scroll */}
          <div
            ref={logContainerRef}
            className="p-6 space-y-4 max-h-80 overflow-y-auto bg-slate-950/95 text-left overscroll-contain"
          >
            <div className="text-slate-500">
              Welcome to Jana's Interactive Terminal. Type <span className="text-indigo-400 font-bold">'freelance'</span>, <span className="text-indigo-400 font-bold">'whoami'</span>, or <span className="text-indigo-400 font-bold">'help'</span>.
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <span>jana@portfolio:~$</span>
                  <span className="text-white">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}

            {/* Input prompt line */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 text-emerald-400 pt-1">
              <span className="font-bold">jana@portfolio:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'freelance' or 'skills'..."
                className="flex-1 bg-transparent text-white font-mono focus:outline-none placeholder-slate-600"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
