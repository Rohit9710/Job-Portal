import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-primary-600">
          JobNest
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-primary-600">
            Browse Jobs
          </Link>

          {!user && (
            <>
              <Link to="/login" className="text-gray-600 hover:text-primary-600">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Get Started
              </Link>
            </>
          )}

          {user && user.role === 'jobseeker' && (
            <>
              <Link to="/my-applications" className="text-gray-600 hover:text-primary-600">
                My Applications
              </Link>
              <Link to="/profile" className="text-gray-600 hover:text-primary-600">
                Profile
              </Link>
            </>
          )}

          {user && user.role === 'recruiter' && (
            <>
              <Link to="/recruiter/dashboard" className="text-gray-600 hover:text-primary-600">
                Dashboard
              </Link>
              <Link to="/recruiter/post-job" className="text-gray-600 hover:text-primary-600">
                Post a Job
              </Link>
              <Link to="/profile" className="text-gray-600 hover:text-primary-600">
                Profile
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
              <span className="text-gray-500">Hi, {user.name.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-700"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
