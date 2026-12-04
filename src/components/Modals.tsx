import React, { useEffect, useState } from 'react';
import { Check, Copy, ShieldCheck, X } from 'lucide-react';

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  imageSrc: string;
  caption: string;
}

export const DiagramLightboxModal: React.FC<LightboxProps> = ({
  open,
  onClose,
  imageSrc,
  caption,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CRT vs GPU architecture comparison diagram"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#23354f] bg-[#0b1322] p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="font-display text-base font-semibold text-slate-100">
            CRT Sweeping Beam vs. Modern Parallel GPU Pixel Matrix
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagram"
            className="rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#1e2d45] bg-[#050b15]">
          <img
            src={imageSrc}
            alt="Comparison between a single sweeping electron beam inside a CRT picture tube and a parallel GPU driving an LED pixel grid"
            referrerPolicy="no-referrer"
            className="h-auto w-full object-contain"
          />
        </div>

        <p className="mt-3 text-xs text-slate-400">{caption}</p>
      </div>
    </div>
  );
};

interface NdaModalProps {
  open: boolean;
  onClose: () => void;
}

export const NdaBriefingModal: React.FC<NdaModalProps> = ({ open, onClose }) => {
  const [organization, setOrganization] = useState('');
  const [program, setProgram] = useState<'SelectUSA' | 'RVO Netherlands' | 'Deep-Tech Investor' | 'Research Partner'>('SelectUSA');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const briefingText = [
    'Subject: NDA Briefing Request — Hybrid Electro-Mechanical Data Center & Materials R&D',
    `Program Track: ${program}`,
    `Organization / Facilitator: ${organization.trim() || '[Your Organization]'}`,
    `Focus / Notes: ${notes.trim() || 'Requesting technical walkthrough under mutual NDA for SelectUSA / RVO evaluation.'}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefingText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request Private R&D NDA Briefing"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#23354f] bg-[#0e1729] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-white">
              Private R&amp;D Hardware Briefing
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-700 bg-slate-800/80 p-1.5 text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          While Silicon &amp; Light is an open educational lab, our core Hybrid Electro-Mechanical
          Data Center and Advanced Materials architecture remains NDA-protected for{' '}
          <span className="text-amber-300 font-medium">SelectUSA</span> and{' '}
          <span className="text-amber-300 font-medium">RVO Netherlands</span> evaluations.
        </p>

        {submitted ? (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <p className="font-semibold text-emerald-300">Briefing Request Prepared</p>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">
              Copy the structured NDA briefing summary below to attach to your SelectUSA / RVO
              facilitator correspondence or LinkedIn message.
            </p>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-700 bg-[#08101f] p-3 font-mono-tabular text-xs text-slate-200">
              {briefingText}
            </pre>
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied to Clipboard' : 'Copy Request Text'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-300">
              <span>Evaluation Program Track</span>
              <select
                value={program}
                onChange={(e) =>
                  setProgram(
                    e.target.value as
                      | 'SelectUSA'
                      | 'RVO Netherlands'
                      | 'Deep-Tech Investor'
                      | 'Research Partner',
                  )
                }
                className="rounded-lg border border-slate-700 bg-[#08101f] px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-400"
              >
                <option value="SelectUSA">SelectUSA</option>
                <option value="RVO Netherlands">RVO (Netherlands Enterprise Agency)</option>
                <option value="Deep-Tech Investor">Deep-Tech Investor</option>
                <option value="Research Partner">Research Partner</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-300">
              <span>Organization / Facilitator Name</span>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., SelectUSA Investment Desk or RVO Advisor"
                className="rounded-lg border border-slate-700 bg-[#08101f] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-400"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-300">
              <span>Technical Scope or NDA Questions (Optional)</span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share areas of interest (optical trays, thermal telemetry, materials R&D)..."
                className="rounded-lg border border-slate-700 bg-[#08101f] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-400"
              />
            </label>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Template'}</span>
              </button>
              <button
                type="submit"
                className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300"
              >
                Prepare Briefing
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
