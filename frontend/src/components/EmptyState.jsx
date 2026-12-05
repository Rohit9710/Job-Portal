import React from 'react';

const EmptyState = ({ icon: Icon, title, text, action }) => (
  <div className="panel flex flex-col items-center px-6 py-14 text-center">
    {Icon && (
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-6 w-6" />
      </div>
    )}
    <h3 className="text-lg font-bold">{title}</h3>
    {text && <p className="mt-1 max-w-sm text-sm text-ink-500">{text}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
