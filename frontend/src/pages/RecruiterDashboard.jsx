import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Users, X, FileText, ExternalLink, MapPin, Briefcase } from 'lucide-react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { Skeleton } from '../components/Skeleton';
import { timeAgo } from '../utils/format';

const stages = [
  { value: 'pending', label: 'Pending' },
  { value: 'shortlisted', label: 'Shortlist' },
  { value: 'rejected', label: 'Reject' },
  { value: 'hired', label: 'Hire' },
];

const RecruiterDashboard = () => {
  const toast = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeJob, setActiveJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  useEffect(() => {
    api.get('/jobs/recruiter/my-jobs').then(({ data }) => setJobs(data)).catch(() => toast.error('Could not load your jobs.')).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openApplicants = async (job) => {
    setActiveJob(job);
    setApplicants([]);
    setLoadingApplicants(true);
    try {
      const { data } = await api.get(`/applications/job/${job._id}`);
      setApplicants(data);
    } catch (err) {
      toast.error('Could not load applicants.');
    } finally {
      setLoadingApplicants(false);
    }
  };

  const setStatus = async (app, status) => {
    if (app.status === status) return;
    try {
      await api.put(`/applications/${app._id}/status`, { status });
      setApplicants((prev) => prev.map((a) => (a._id === app._id ? { ...a, status } : a)));
      toast.success(`${app.applicant?.name || 'Applicant'} marked as ${status}.`);
    } catch (err) {
      toast.error('Could not update the status. Try again.');
    }
  };

  const toggleStatus = async (job) => {
    const status = job.status === 'open' ? 'closed' : 'open';
    try {
      const { data } = await api.put(`/jobs/${job._id}`, { status });
      setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, status: data.status } : j)));
      toast.success(status === 'closed' ? 'Job closed to new applications.' : 'Job reopened.');
    } catch (err) {
      toast.error('Could not update the job.');
    }
  };

  const removeJob = async (job) => {
    if (!window.confirm(`Delete "${job.title}"? This can't be undone.`)) return;
    try {
      await api.delete(`/jobs/${job._id}`);
      setJobs((prev) => prev.filter((j) => j._id !== job._id));
      toast.success('Job deleted.');
    } catch (err) {
      toast.error('Could not delete the job.');
    }
  };

  const openCount = jobs.filter((j) => j.status === 'open').length;
  const applicantCount = jobs.reduce((n, j) => n + (j.applicantsCount || 0), 0);

  return (
    <div className="page py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Dashboard</h1>
          <p className="mt-1 text-ink-500">Your postings and the people who applied.</p>
        </div>
        <Link to="/recruiter/post-job" className="btn-primary"><Plus className="h-4 w-4" /> Post a job</Link>
      </div>

      <dl className="mt-8 grid grid-cols-3 divide-x divide-ink-200 rounded-2xl border border-ink-200 bg-white">
        {[['Jobs posted', jobs.length], ['Open now', openCount], ['Total applicants', applicantCount]].map(([label, value]) => (
          <div key={label} className="p-5 sm:p-6">
            <dd className="font-display text-3xl font-extrabold sm:text-4xl">{loading ? '–' : value}</dd>
            <dt className="mt-1 text-sm text-ink-500">{label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-8 space-y-3">
        {loading ? (
          [...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)
        ) : jobs.length === 0 ? (
          <EmptyState icon={Briefcase} title="You haven't posted a job yet" text="Post your first role and applicants will appear here." action={<Link to="/recruiter/post-job" className="btn-primary">Post a job</Link>} />
        ) : (
          jobs.map((job) => (
            <div key={job._id} className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link to={`/jobs/${job._id}`} className="truncate text-lg font-bold hover:text-brand-600">{job.title}</Link>
                  <StatusBadge status={job.status} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-ink-500">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
                  <span>{job.jobType}</span>
                  <span>Posted {timeAgo(job.createdAt)}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => openApplicants(job)} className="btn-dark">
                  <Users className="h-4 w-4" /> {job.applicantsCount || 0} applicants
                </button>
                <button onClick={() => toggleStatus(job)} className="btn-outline">{job.status === 'open' ? 'Close' : 'Reopen'}</button>
                <button onClick={() => removeJob(job)} className="btn-danger" aria-label={`Delete ${job.title}`}><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))
        )}
      </div>

      {activeJob && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 animate-fade-in bg-ink/50" onClick={() => setActiveJob(null)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-lg animate-slide-in overflow-y-auto bg-fog shadow-2xl" role="dialog" aria-label={`Applicants for ${activeJob.title}`}>
            <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-ink-200 bg-white p-5">
              <div>
                <h2 className="text-xl font-extrabold">{activeJob.title}</h2>
                <p className="text-sm text-ink-500">{applicants.length} {applicants.length === 1 ? 'applicant' : 'applicants'}</p>
              </div>
              <button onClick={() => setActiveJob(null)} aria-label="Close" className="rounded-md p-1.5 text-ink-500 hover:bg-ink-100"><X className="h-5 w-5" /></button>
            </div>

            <div className="space-y-4 p-5">
              {loadingApplicants ? (
                [...Array(2)].map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-2xl" />)
              ) : applicants.length === 0 ? (
                <EmptyState icon={Users} title="No applicants yet" text="When someone applies, they'll show up here." />
              ) : (
                applicants.map((app) => (
                  <div key={app._id} className="panel p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-bold">{app.applicant?.name}</p>
                        <a href={`mailto:${app.applicant?.email}`} className="text-sm text-brand-600 hover:underline">{app.applicant?.email}</a>
                      </div>
                      <StatusBadge status={app.status} />
                    </div>

                    {(app.applicant?.experience || app.applicant?.education) && (
                      <p className="mt-3 text-sm text-ink-600">{[app.applicant.experience, app.applicant.education].filter(Boolean).join(' · ')}</p>
                    )}
                    {app.applicant?.skills?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">{app.applicant.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                    )}
                    {app.coverLetter && (
                      <div className="mt-3 rounded-lg bg-fog p-3 text-sm text-ink-700">
                        <p className="mb-1 flex items-center gap-1.5 font-semibold"><FileText className="h-4 w-4" /> Cover letter</p>
                        <p className="whitespace-pre-line">{app.coverLetter}</p>
                      </div>
                    )}
                    {(app.resumeUrl || app.applicant?.resumeUrl) && (
                      <a href={app.resumeUrl || app.applicant.resumeUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                        View resume <ExternalLink className="h-4 w-4" />
                      </a>
                    )}

                    <div className="mt-4 grid grid-cols-4 gap-1 rounded-lg bg-ink-100 p-1" role="group" aria-label="Set status">
                      {stages.map((s) => (
                        <button
                          key={s.value}
                          onClick={() => setStatus(app, s.value)}
                          aria-pressed={app.status === s.value}
                          className={`rounded-md py-2 text-xs font-bold transition-colors ${
                            app.status === s.value ? 'bg-white text-ink shadow-sm' : 'text-ink-500 hover:text-ink'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
