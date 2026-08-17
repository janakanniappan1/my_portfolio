import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Sparkles, Check, ArrowRight, ArrowLeft, Send, Loader2,
  Code, Globe, Cpu, Rocket, Clock, DollarSign, MessageSquare, User, Mail, Phone, ExternalLink 
} from 'lucide-react';

// FormSubmit activated endpoint token for janakanniappanlink2@gmail.com
const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/c704951e14222c0c759818110fc6f1b9';
const INQUIRY_RECIPIENT_EMAIL = 'janakanniappanlink2@gmail.com';

interface FreelanceInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FreelanceInquiryModal: React.FC<FreelanceInquiryModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Lock background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Reset state when closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setIsSubmitting(false);
        setIsSubmitted(false);
      }, 300);
    }
  }, [isOpen]);

  const projectTypes = [
    { id: 'fullstack', label: 'Full-Stack Web App', desc: 'React, TypeScript, Database & Backend API', icon: Code },
    { id: 'website', label: 'Modern Website / Landing Page', desc: 'Fast, responsive with fluid animations', icon: Globe },
    { id: 'aiml', label: 'AI / ML Integration', desc: 'Computer vision, OCR, or NLP models', icon: Cpu },
    { id: 'mvp', label: 'Startup MVP Prototype', desc: 'Quick turnaround product for testing ideas', icon: Rocket },
  ];

  const budgetRanges = [
    '₹5,000 – ₹15,000 ($100–$200)',
    '₹15,000 – ₹35,000 ($200–$450)',
    '₹35,000 – ₹75,000 ($450–$900)',
    'Flexible / Let\'s Discuss',
  ];

  const timelines = [
    'Urgent (Within 1 week)',
    '1 – 2 Weeks',
    '3 – 4 Weeks',
    'Flexible Timeline',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || isSubmitting) return;

    setIsSubmitting(true);

    const payload = {
      _subject: `🚀 New Freelance Project Inquiry from ${clientName} (${projectType || 'Custom Project'})`,
      _template: 'table',
      _captcha: 'false',
      'Client Name': clientName,
      'Client Email': clientEmail,
      'Phone / WhatsApp': clientPhone || 'Not provided',
      'Project Type': projectType || 'Custom Web / AI Project',
      'Estimated Budget': budget || 'Flexible',
      'Target Timeline': timeline || 'Flexible',
      'Project Description & Goals': description || 'To be discussed during discovery call.',
      'Submitted At': new Date().toLocaleString(),
    };

    try {
      // Direct HTTP submission straight to your Gmail inbox via activated token
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        // Fallback to mail client if API encounters an issue
        triggerMailtoFallback();
        setIsSubmitted(true);
      }
    } catch {
      // Fallback if offline or blocked by browser extension
      triggerMailtoFallback();
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerMailtoFallback = () => {
    const emailSubject = encodeURIComponent(`Freelance Project Inquiry from ${clientName} (${projectType || 'Web Project'})`);
    const emailBody = encodeURIComponent(
      `Hello Jana,\n\nI would like to discuss a freelance project with you.\n\n` +
      `📌 PROJECT DETAILS:\n` +
      `• Client Name: ${clientName}\n` +
      `• Email: ${clientEmail}\n` +
      `• Phone/WhatsApp: ${clientPhone || 'Not provided'}\n` +
      `• Project Type: ${projectType || 'Custom Project'}\n` +
      `• Estimated Budget: ${budget || 'Flexible'}\n` +
      `• Target Timeline: ${timeline || 'Flexible'}\n\n` +
      `📝 PROJECT DESCRIPTION & GOALS:\n${description || 'To be discussed during discovery call.'}\n\n` +
      `Looking forward to hearing from you!`
    );
    window.location.href = `mailto:${INQUIRY_RECIPIENT_EMAIL}?subject=${emailSubject}&body=${emailBody}`;
  };

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none pointer-events-auto">
        {/* Full Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[99999]"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: 'spring', damping: 28, stiffness: 360 }}
          className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-[100000] my-auto max-h-[92vh] flex flex-col select-text"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-950 font-display">
                  Start a Freelance Project
                </h3>
                <span className="text-[10px] font-mono text-slate-500 font-semibold">
                  Step {step} of 3 — Project Questionnaire
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-700 hover:text-slate-950 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Step Progress Bar */}
          <div className="w-full bg-slate-100 h-1">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-sky-500 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {/* Modal Form Content */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 text-left">
            {!isSubmitted ? (
              <>
                {/* STEP 1: Project Type Selection */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="text-xl font-bold text-slate-950 font-display">
                        1. What type of project are you looking to build?
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Select the primary focus for your requirements.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {projectTypes.map((type) => {
                        const Icon = type.icon;
                        const isSelected = projectType === type.label;
                        return (
                          <div
                            key={type.id}
                            onClick={() => setProjectType(type.label)}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? 'bg-indigo-50/70 border-indigo-600 shadow-md shadow-indigo-500/10'
                                : 'bg-white border-slate-200 hover:border-indigo-300'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className={`p-2 rounded-xl ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              {isSelected && <Check className="w-4 h-4 text-indigo-600" />}
                            </div>
                            <h5 className="text-sm font-bold text-slate-900 font-sans">{type.label}</h5>
                            <p className="text-[11px] text-slate-500 mt-1">{type.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Timeline, Budget & Description */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div>
                      <h4 className="text-xl font-bold text-slate-950 font-display">
                        2. Scope, Budget & Timeline
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Help me understand your target parameters.
                      </p>
                    </div>

                    {/* Timeline */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-sky-600" />
                        <span>Estimated Timeline</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {timelines.map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setTimeline(t)}
                            className={`p-2.5 text-xs font-mono rounded-xl border text-left transition-all cursor-pointer ${
                              timeline === t
                                ? 'bg-sky-50 border-sky-500 text-sky-900 font-bold'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget Range */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Budget Range</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {budgetRanges.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setBudget(b)}
                            className={`p-2.5 text-xs font-mono rounded-xl border text-left transition-all cursor-pointer ${
                              budget === b
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Project Brief */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Brief Project Summary (Optional)</span>
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell me a bit about your product idea, target audience, reference sites, or specific features needed..."
                        rows={3}
                        className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Contact & Direct Submission */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="text-xl font-bold text-slate-950 font-display">
                        3. Your Contact Information
                      </h4>
                      <p className="text-xs text-slate-600 mt-1">
                        Where should I send the project quote & discovery notes?
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-xs font-mono font-bold text-slate-700 mb-1">
                          Your Name / Company *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                          <input
                            type="text"
                            required
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder="e.g. Alex Smith"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-bold text-slate-700 mb-1">
                          Your Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                          <input
                            type="email"
                            required
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            placeholder="e.g. alex@company.com"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-bold text-slate-700 mb-1">
                          WhatsApp / Phone Number (Optional)
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                          <input
                            type="text"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      {/* Summary Recap Box */}
                      <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs space-y-1">
                        <div className="font-mono font-bold text-indigo-900">Inquiry Destination:</div>
                        <div className="text-slate-700">
                          Directly connected to Jana's verified inbox.
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </>
            ) : (
              /* SUBMISSION SUCCESS CONFIRMATION */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center flex flex-col items-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-300 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h4 className="text-2xl font-extrabold text-slate-950 font-display">
                  Project Inquiry Sent Successfully!
                </h4>
                <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                  Thank you, <span className="font-bold text-slate-900">{clientName}</span>! Your project requirements have been delivered directly to Jana.
                </p>
                <p className="text-xs text-slate-500 font-mono">
                  I will review your scope and reply to <span className="text-slate-800 font-bold">{clientEmail}</span> within a few hours.
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={onClose}
                    className="px-8 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold shadow-md transition-all cursor-pointer"
                  >
                    Done & Return to Portfolio
                  </button>
                  <button
                    onClick={triggerMailtoFallback}
                    className="px-5 py-3 rounded-full glass-panel border border-slate-300 text-slate-700 hover:text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Open in Email App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer Action Controls */}
          {!isSubmitted && (
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-full glass-panel border border-slate-300 text-slate-700 hover:text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 hover:from-indigo-700 hover:to-sky-600 text-white text-xs font-mono font-bold shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!clientName || !clientEmail || isSubmitting}
                  className="px-8 py-2.5 rounded-full bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-mono font-bold shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending to Jana's Inbox...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Project Details to Jana</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
