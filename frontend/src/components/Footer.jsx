import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => (
  <footer className="mt-20 bg-ink text-ink-200">
    <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <Logo light />
        <p className="mt-3 max-w-xs text-sm text-ink-400">
          A job portal for job seekers and recruiters, built with the MERN stack.
        </p>
      </div>
      <nav className="flex gap-6 text-sm font-medium" aria-label="Footer">
        <Link to="/jobs" className="hover:text-white">Browse jobs</Link>
        <Link to="/register" className="hover:text-white">Create account</Link>
        <Link to="/login" className="hover:text-white">Log in</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;
