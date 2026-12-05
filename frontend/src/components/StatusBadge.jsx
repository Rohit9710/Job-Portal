import React from 'react';

const styles = {
  pending: 'bg-marigold-50 text-marigold-700',
  shortlisted: 'bg-brand-50 text-brand-600',
  rejected: 'bg-coral-50 text-coral-700',
  hired: 'bg-mint-50 text-mint-700',
  open: 'bg-mint-50 text-mint-700',
  closed: 'bg-ink-100 text-ink-500',
};

const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[status] || styles.closed}`}>
    {status}
  </span>
);

export default StatusBadge;
