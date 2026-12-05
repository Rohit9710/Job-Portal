import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import CompanyAvatar from './CompanyAvatar';

const steps = [
  { label: 'Applied', delay: 0 },
  { label: 'Shortlisted', delay: 1.2 },
  { label: 'Hired', delay: 2.4 },
];

// Hero visual: one animated example of what an application looks like in JobNest.
const PipelineCard = () => {
  const [run, setRun] = useState(0);

  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-6 text-ink shadow-2xl">
      <div className="flex items-center gap-3">
        <CompanyAvatar name="Sample Company" />
        <div>
          <p className="font-display text-lg font-bold leading-tight">Frontend Developer</p>
          <p className="text-sm text-ink-500">Sample application</p>
        </div>
      </div>

      <div className="mt-8" key={run}>
        <div className="relative mx-3.5 h-0.5 bg-ink-200">
          <div className="absolute inset-y-0 left-0 w-0 animate-track bg-mint-500" />
          <div className="absolute inset-0 flex items-center justify-between">
            {steps.map((s) => (
              <span
                key={s.label}
                style={{ animationDelay: `${s.delay}s` }}
                className="flex h-7 w-7 -translate-y-0 animate-dot-on items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-400"
              >
                <Check className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 flex justify-between text-xs font-semibold text-ink-600">
          {steps.map((s) => <span key={s.label}>{s.label}</span>)}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-ink-100 pt-4 text-sm text-ink-500">
        <span>Every status change shows up on the applicant's page.</span>
        <button onClick={() => setRun(run + 1)} className="ml-3 inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700">
          <RotateCcw className="h-4 w-4" /> Replay
        </button>
      </div>
    </div>
  );
};

export default PipelineCard;
