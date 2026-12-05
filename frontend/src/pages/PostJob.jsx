import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import JobCard from '../components/JobCard';
import { splitList } from '../utils/format';

const types = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];

const PostJob = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    title: '', company: '', location: '', description: '', jobType: 'Full-time', category: '',
    skillsRequired: '', salaryMin: '', salaryMax: '', experienceRequired: '', vacancies: 1,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        skillsRequired: splitList(form.skillsRequired),
        salaryMin: Number(form.salaryMin) || 0,
        salaryMax: Number(form.salaryMax) || 0,
        vacancies: Number(form.vacancies) || 1,
      };
      const { data } = await api.post('/jobs', payload);
      toast.success('Job posted. It is live now.');
      navigate(`/jobs/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not post the job. Check the fields and try again.');
    } finally {
      setLoading(false);
    }
  };

  const preview = {
    ...form,
    company: form.company || user?.companyName || '',
    skillsRequired: splitList(form.skillsRequired),
    salaryMin: Number(form.salaryMin) || 0,
    salaryMax: Number(form.salaryMax) || 0,
  };

  return (
    <div className="page py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Post a job</h1>
      <p className="mt-1 text-ink-500">Fill in the details. The preview shows what job seekers will see.</p>

      {error && <div role="alert" className="mt-6 rounded-lg bg-coral-50 p-3 text-sm font-medium text-coral-700">{error}</div>}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
        <form onSubmit={submit} className="panel space-y-5 p-6 sm:p-8">
          <div>
            <label htmlFor="title" className="label">Job title</label>
            <input id="title" name="title" required value={form.title} onChange={change} placeholder="e.g. Frontend Developer" className="field" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="label">Company</label>
              <input id="company" name="company" required value={form.company} onChange={change} placeholder={user?.companyName || 'Company name'} className="field" />
            </div>
            <div>
              <label htmlFor="location" className="label">Location</label>
              <input id="location" name="location" required value={form.location} onChange={change} placeholder="e.g. Delhi or Remote" className="field" />
            </div>
          </div>
          <div>
            <label className="label">Job type</label>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button key={t} type="button" aria-pressed={form.jobType === t} onClick={() => setForm({ ...form, jobType: t })}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${form.jobType === t ? 'border-brand-500 bg-brand-500 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-400'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="description" className="label">Description</label>
            <textarea id="description" name="description" required rows={6} value={form.description} onChange={change} placeholder="What will this person do, and what should they bring?" className="field resize-y" />
          </div>
          <div>
            <label htmlFor="skillsRequired" className="label">Skills <span className="font-normal text-ink-400">(separate with commas)</span></label>
            <input id="skillsRequired" name="skillsRequired" value={form.skillsRequired} onChange={change} placeholder="React, Node.js, MongoDB" className="field" />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="salaryMin" className="label">Min salary (₹)</label>
              <input id="salaryMin" type="number" min="0" name="salaryMin" value={form.salaryMin} onChange={change} className="field" />
            </div>
            <div>
              <label htmlFor="salaryMax" className="label">Max salary (₹)</label>
              <input id="salaryMax" type="number" min="0" name="salaryMax" value={form.salaryMax} onChange={change} className="field" />
            </div>
            <div>
              <label htmlFor="vacancies" className="label">Openings</label>
              <input id="vacancies" type="number" min="1" name="vacancies" value={form.vacancies} onChange={change} className="field" />
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="experienceRequired" className="label">Experience</label>
              <input id="experienceRequired" name="experienceRequired" value={form.experienceRequired} onChange={change} placeholder="e.g. 0-2 years" className="field" />
            </div>
            <div>
              <label htmlFor="category" className="label">Category</label>
              <input id="category" name="category" value={form.category} onChange={change} placeholder="e.g. Engineering" className="field" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? 'Posting…' : 'Post job'}</button>
        </form>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-sm font-semibold text-ink-500">Preview</p>
          <JobCard job={preview} preview />
        </div>
      </div>
    </div>
  );
};

export default PostJob;
