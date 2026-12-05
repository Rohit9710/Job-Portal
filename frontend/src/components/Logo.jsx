import React from 'react';
import { Link } from 'react-router-dom';

export const LogoMark = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#3D4DF5" />
    <path d="M25 9v14a6 6 0 0 1-12 0" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
    <circle cx="13" cy="12" r="2.4" fill="#FFB627" />
  </svg>
);

const Logo = ({ light = false }) => (
  <Link to="/" className="inline-flex items-center gap-2.5" aria-label="JobNest home">
    <LogoMark />
    <span className={`font-display text-xl font-bold ${light ? 'text-white' : 'text-ink'}`}>JobNest</span>
  </Link>
);

export default Logo;
