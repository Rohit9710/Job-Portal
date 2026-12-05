import React from 'react';
import Logo from './Logo';
import PipelineCard from './PipelineCard';

// Split layout used by Login and Register
const AuthShell = ({ title, subtitle, children }) => (
  <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
    <div className="dot-grid relative hidden flex-col justify-between bg-ink p-12 text-white lg:flex">
      <Logo light />
      <div>
        <h2 className="max-w-md text-4xl font-extrabold leading-tight">Your next role, or your next hire, starts here.</h2>
        <p className="mt-4 max-w-sm text-ink-200">Apply in a minute, follow every application, and keep hiring in one place.</p>
        <div className="mt-10"><PipelineCard /></div>
      </div>
      <p className="text-sm text-ink-400">JobNest</p>
    </div>

    <div className="flex items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-extrabold">{title}</h1>
        <p className="mt-2 text-ink-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  </div>
);

export default AuthShell;
