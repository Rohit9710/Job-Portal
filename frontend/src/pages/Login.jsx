import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthShell from '../components/AuthShell';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success(`Welcome back, ${data.name.split(' ')[0]}.`);
      navigate(data.role === 'recruiter' ? '/recruiter/dashboard' : '/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log in. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Log in" subtitle="Welcome back. Pick up where you left off.">
      {error && <div role="alert" className="mb-5 rounded-lg bg-coral-50 p-3 text-sm font-medium text-coral-700">{error}</div>}
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" name="email" required autoComplete="email" value={form.email} onChange={change} className="field" />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} name="password" required autoComplete="current-password" value={form.password} onChange={change} className="field pr-11" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 px-3.5 text-ink-400 hover:text-ink">
              {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? 'Logging in…' : 'Log in'}</button>
      </form>
      <p className="mt-6 text-sm text-ink-500">
        New to JobNest? <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">Create an account</Link>
      </p>
    </AuthShell>
  );
};

export default Login;
