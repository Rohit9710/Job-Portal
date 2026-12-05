import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { MapPin, Clock, Users, Briefcase, CheckCircle2, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CompanyAvatar from '../components/CompanyAvatar';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import { Skeleton } from '../components/Skeleton';
import { timeAgo, formatSalary } from '../utils/format';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data)).catch(() => setJob(null)).finally(() => setLoading(false));
  }, [id]);

  // Find out whether this job seeker has already applied
  useEffect(() => {
    if (user?.role !== 'jobseeker') return;
    api
      .get('/applications/my-applications')
      .then(({ data }) => setApplication(data.find((a) => a.job?._id === id) || null))
      .catch(() => {});
  }, [id, user]);

  const apply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setApplying(true);
    try {
      const { data } = await api.post(`/applications/${id}`, { coverLetter });
      setApplication(data);
      setJob((j) => ({ ...j, applicantsCount: (j.applicantsCount || 0) + 1 }));
      toast.success('Application sent. You can track it under My applications.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send your application. Try again.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="page max-w-4xl py-10 space-y-4">
        <Skeleton className="h-8 w-2/3" /><Skeleton className="h-5 w-1/3" /><Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (!job) {
    return (
      <div className="page max-w-2xl py-16">
        <EmptyState title="This job is no longer available" text="It may have been removed by the recruiter." action={<Link to="/jobs" className="btn-primary">Browse jobs</Link>} />
      </div>
    );
  }

  const salary = formatSalary(job.salaryMin, job.salaryMax);
  const isOpen = job.status === 'open';

  return (
    <div className="page py-8">
      <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> All jobs
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <article className="panel p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <CompanyAvatar name={job.company} size="lg" />
            <div>
              <h1 className="text-3xl font-extrabold leading-tight">{job.title}</h1>
              <p className="mt-1 font-semibold text-ink-500">{job.company}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-600">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
            <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{job.jobType}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />Posted {timeAgo(job.createdAt)}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" />{job.applicantsCount || 0} applied</span>
          </div>

          {job.skillsRequired?.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-bold">Skills</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">{job.skillsRequired.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-lg font-bold">About the role</h2>
            <p className="mt-2 max-w-prose whitespace-pre-line leading-relaxed text-ink-700">{job.description}</p>
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="panel p-6">
            <dl className="space-y-4 text-sm">
              {salary && (<div><dt className="text-ink-500">Salary</dt><dd className="text-lg font-bold">{salary}</dd></div>)}
              <div><dt className="text-ink-500">Experience</dt><dd className="font-semibold">{job.experienceRequired}</dd></div>
              <div><dt className="text-ink-500">Openings</dt><dd className="font-semibold">{job.vacancies}</dd></div>
            </dl>

            <div className="mt-6 border-t border-ink-100 pt-6">
              {user?.role === 'recruiter' ? (
                <p className="text-sm text-ink-500">You're signed in as a recruiter. Manage this posting from your dashboard.</p>
              ) : !isOpen ? (
                <p className="text-sm font-semibold text-ink-500">This job is closed to new applications.</p>
              ) : application ? (
                <div>
                  <div className="flex items-center gap-2 font-bold text-mint-700"><CheckCircle2 className="h-5 w-5" /> You applied</div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-ink-500">Status <StatusBadge status={application.status} /></div>
                  <Link to="/my-applications" className="btn-outline mt-4 w-full">View my applications</Link>
                </div>
              ) : user ? (
                <form onSubmit={apply}>
                  <label htmlFor="cover" className="label">Cover letter <span className="font-normal text-ink-400">(optional)</span></label>
                  <textarea id="cover" rows={5} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell the recruiter why you're a good fit." className="field resize-y" />
                  <button type="submit" disabled={applying} className="btn-primary mt-4 w-full py-3">{applying ? 'Sending…' : 'Apply for this job'}</button>
                </form>
              ) : (
                <div>
                  <p className="mb-4 text-sm text-ink-500">Create a free account to apply.</p>
                  <Link to="/login" className="btn-primary w-full py-3">Log in to apply</Link>
                  <Link to="/register" className="btn-outline mt-2 w-full">Create account</Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default JobDetails;
