import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CompanyAvatar from '../components/CompanyAvatar';
import { Skeleton } from '../components/Skeleton';
import { splitList } from '../utils/format';

const Field = ({ id, label, children }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    {children}
  </div>
);

const Profile = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const seeker = user.role === 'jobseeker';

  useEffect(() => {
    api.get('/profile').then(({ data }) => setForm({ ...data, skills: data.skills?.join(', ') || '' })).catch(() => toast.error('Could not load your profile.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/profile', { ...form, skills: splitList(form.skills) });
      toast.success('Profile saved.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <div className="page max-w-3xl py-10"><Skeleton className="h-96 w-full rounded-2xl" /></div>;

  const checklist = seeker
    ? [['Name', form.name], ['Phone', form.phone], ['Location', form.location], ['Bio', form.bio], ['Skills', form.skills], ['Experience', form.experience], ['Education', form.education], ['Resume link', form.resumeUrl]]
    : [['Name', form.name], ['Phone', form.phone], ['Location', form.location], ['Bio', form.bio], ['Company name', form.companyName], ['Company description', form.companyDescription]];
  const done = checklist.filter(([, v]) => v && String(v).trim()).length;
  const percent = Math.round((done / checklist.length) * 100);

  return (
    <div className="page py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <form onSubmit={submit} className="panel space-y-5 p-6 sm:p-8">
          <h1 className="text-3xl font-extrabold">Your profile</h1>

          <Field id="name" label="Full name"><input id="name" name="name" value={form.name || ''} onChange={change} className="field" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="phone" label="Phone"><input id="phone" name="phone" value={form.phone || ''} onChange={change} className="field" /></Field>
            <Field id="location" label="Location"><input id="location" name="location" value={form.location || ''} onChange={change} className="field" /></Field>
          </div>
          <Field id="bio" label="Bio"><textarea id="bio" name="bio" rows={3} value={form.bio || ''} onChange={change} className="field resize-y" /></Field>

          {seeker ? (
            <>
              <Field id="skills" label="Skills (separate with commas)">
                <input id="skills" name="skills" value={form.skills || ''} onChange={change} placeholder="React, Node.js, MongoDB" className="field" />
              </Field>
              {splitList(form.skills).length > 0 && (
                <div className="-mt-2 flex flex-wrap gap-1.5">{splitList(form.skills).map((s) => <span key={s} className="chip">{s}</span>)}</div>
              )}
              <Field id="experience" label="Experience"><input id="experience" name="experience" value={form.experience || ''} onChange={change} placeholder="e.g. Intern at a startup, 6 months" className="field" /></Field>
              <Field id="education" label="Education"><input id="education" name="education" value={form.education || ''} onChange={change} className="field" /></Field>
              <Field id="resumeUrl" label="Resume link"><input id="resumeUrl" name="resumeUrl" value={form.resumeUrl || ''} onChange={change} placeholder="Link to your resume (Google Drive, etc.)" className="field" /></Field>
            </>
          ) : (
            <>
              <Field id="companyName" label="Company name"><input id="companyName" name="companyName" value={form.companyName || ''} onChange={change} className="field" /></Field>
              <Field id="companyDescription" label="Company description"><textarea id="companyDescription" name="companyDescription" rows={3} value={form.companyDescription || ''} onChange={change} className="field resize-y" /></Field>
            </>
          )}

          <button type="submit" disabled={saving} className="btn-primary w-full py-3">{saving ? 'Saving…' : 'Save changes'}</button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <CompanyAvatar name={form.name || 'U'} />
              <div className="min-w-0">
                <p className="truncate font-bold">{form.name}</p>
                <p className="text-sm text-ink-500">{seeker ? 'Job seeker' : 'Recruiter'}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold">Profile complete</p>
                <p className="font-display text-xl font-extrabold">{percent}%</p>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full bg-mint-500 transition-all duration-500" style={{ width: `${percent}%` }} />
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm">
              {checklist.map(([label, value]) => {
                const ok = value && String(value).trim();
                return (
                  <li key={label} className={`flex items-center gap-2 ${ok ? 'text-ink' : 'text-ink-400'}`}>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full ${ok ? 'bg-mint-500 text-white' : 'border border-ink-200'}`}>
                      {ok && <Check className="h-3.5 w-3.5" />}
                    </span>
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Profile;
