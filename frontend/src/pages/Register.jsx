import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Search, Building2 } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AuthShell from '../components/AuthShell';

const roles = [
  { value: 'jobseeker', title: 'I want a job', text: 'Search and apply', icon: Search },
  { value: 'recruiter', title: 'I\'m hiring', text: 'Post and review', icon: Building2 },
];

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'jobseeker', companyName: '' });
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
      const { data } = await api.post('/auth/register', form);
      login(data);
      toast.success('Account created. Welcome to JobNest.');
      navigate(data.role === 'recruiter' ? '/recruiter/dashboard' : '/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Create your account" subtitle="Free to join. Choose how you'll use JobNest.">
      {error && <div role="alert" className="mb-5 rounded-lg bg-coral-50 p-3 text-sm font-medium text-coral-700">{error}</div>}
      <form onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
          {roles.map((r) => {
            const active = form.role === r.value;
            return (
              <button
                key={r.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm({ ...form, role: r.value })}
                className={`rounded-xl border-2 p-4 text-left transition-colors ${active ? 'border-brand-500 bg-brand-50' : 'border-ink-200 bg-white hover:border-ink-400'}`}
              >
                <r.icon className={`h-6 w-6 ${active ? 'text-brand-600' : 'text-ink-400'}`} />
                <p className="mt-3 font-bold">{r.title}</p>
                <p className="text-sm text-ink-500">{r.text}</p>
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="name" className="label">Full name</label>
          <input id="name" name="name" required autoComplete="name" value={form.name} onChange={change} className="field" />
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" name="email" required autoComplete="email" value={form.email} onChange={change} className="field" />
        </div>
        {form.role === 'recruiter' && (
          <div>
            <label htmlFor="companyName" className="label">Company name</label>
            <input id="companyName" name="companyName" value={form.companyName} onChange={change} className="field" />
          </div>
        )}
        <div>
          <label htmlFor="password" className="label">Password <span className="font-normal text-ink-400">(at least 6 characters)</span></label>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} name="password" required minLength={6} autoComplete="new-password" value={form.password} onChange={change} className="field pr-11" />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute inset-y-0 right-0 px-3.5 text-ink-400 hover:text-ink">
              {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? 'Creating account…' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-sm text-ink-500">
        Already have an account? <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Log in</Link>
      </p>
    </AuthShell>
  );
};

export default Register;
