import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-brand-50 text-brand-600' : 'text-ink-600 hover:text-ink'
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = [{ to: '/jobs', label: 'Browse jobs' }];
  if (user?.role === 'jobseeker') links.push({ to: '/my-applications', label: 'My applications' });
  if (user?.role === 'recruiter') {
    links.push({ to: '/recruiter/dashboard', label: 'Dashboard' }, { to: '/recruiter/post-job', label: 'Post a job' });
  }
  if (user) links.push({ to: '/profile', label: 'Profile' });

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="page flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="flex items-center gap-2 text-sm font-medium text-ink-600">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                  {user.name?.[0]?.toUpperCase()}
                </span>
                {user.name?.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn-outline px-3 py-2">
                <LogOut className="h-4 w-4" /> Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn px-3 text-ink-700 hover:text-ink">Log in</Link>
              <Link to="/register" className="btn-primary">Create account</Link>
            </>
          )}
        </div>

        <button className="rounded-md p-2 text-ink md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-ink-100 bg-white md:hidden">
          <div className="page flex flex-col gap-1 py-3">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
            {user ? (
              <button onClick={handleLogout} className="btn-outline mt-2"><LogOut className="h-4 w-4" /> Log out</button>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-outline flex-1">Log in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">Create account</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
