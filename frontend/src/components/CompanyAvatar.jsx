import React from 'react';

const palette = [
  'bg-brand-500 text-white',
  'bg-mint-700 text-white',
  'bg-coral-500 text-white',
  'bg-marigold-400 text-ink',
  'bg-ink-700 text-white',
];
const sizes = { sm: 'h-9 w-9 text-sm', md: 'h-12 w-12 text-base', lg: 'h-16 w-16 text-xl' };

const CompanyAvatar = ({ name = '?', size = 'md' }) => {
  const idx = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length;
  const letters = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl font-display font-bold ${sizes[size]} ${palette[idx]}`} aria-hidden="true">
      {letters}
    </div>
  );
};

export default CompanyAvatar;
