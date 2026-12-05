import React from 'react';
import { Check, X } from 'lucide-react';

const steps = ['Applied', 'Shortlisted', 'Hired'];
const indexOf = { pending: 0, shortlisted: 1, hired: 2, rejected: 0 };

const ApplicationTrack = ({ status }) => {
  const current = indexOf[status] ?? 0;
  const rejected = status === 'rejected';

  return (
    <div className="flex items-center" aria-label={`Application status: ${status}`}>
      {steps.map((label, i) => {
        const done = !rejected && i <= current;
        const isRejectedStep = rejected && i === 1;
        return (
          <React.Fragment key={label}>
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-bold ${
                  isRejectedStep
                    ? 'border-coral-500 bg-coral-500 text-white'
                    : done || (rejected && i === 0)
                    ? 'border-mint-500 bg-mint-500 text-white'
                    : 'border-ink-200 bg-white text-ink-400'
                }`}
              >
                {isRejectedStep ? <X className="h-4 w-4" /> : done || (rejected && i === 0) ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className={`text-xs font-semibold ${isRejectedStep ? 'text-coral-700' : done ? 'text-ink' : 'text-ink-400'}`}>
                {isRejectedStep ? 'Not selected' : label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span className={`mx-2 mb-5 h-0.5 w-10 sm:w-16 ${!rejected && i < current ? 'bg-mint-500' : 'bg-ink-200'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ApplicationTrack;
