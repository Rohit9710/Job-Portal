import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase, Building2, SearchX } from 'lucide-react';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import PipelineCard from '../components/PipelineCard';
import EmptyState from '../components/EmptyState';
import { JobCardSkeleton } from '../components/Skeleton';
import { useAuth } from '../context/AuthContext';

const quick = [
  { label: 'Full-time', value: 'Full-time' },
  { label: 'Internships', value: 'Internship' },
  { label: 'Remote', value: 'Remote' },
  { label: 'Part-time', value: 'Part-time' },
];

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [query, setQuery] = useState({ keyword: '', location: '' });
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/jobs', { params: { limit: 6 } })
      .then(({ data }) => {
        setJobs(data.jobs);
        setTotal(data.total);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const search = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.keyword) params.set('keyword', query.keyword);
    if (query.location) params.set('location', query.location);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <>
      <section className="dot-grid bg-ink text-white">
        <div className="page grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
              Find a job.<br />Or find the person for it.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-ink-200">
              JobNest connects job seekers with recruiters. Search openings, apply in a minute, and follow every application until you hear back.
            </p>

            <form onSubmit={search} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row">
              <label className="flex flex-1 items-center gap-2 px-3">
                <Search className="h-5 w-5 shrink-0 text-ink-400" />
                <span className="sr-only">Job title, company or skill</span>
                <input
                  value={query.keyword}
                  onChange={(e) => setQuery({ ...query, keyword: e.target.value })}
                  placeholder="Job title or skill"
                  className="w-full bg-transparent py-3 text-ink outline-none placeholder:text-ink-400"
                />
              </label>
              <label className="flex items-center gap-2 border-t border-ink-100 px-3 sm:w-48 sm:border-l sm:border-t-0">
                <MapPin className="h-5 w-5 shrink-0 text-ink-400" />
                <span className="sr-only">Location</span>
                <input
                  value={query.location}
                  onChange={(e) => setQuery({ ...query, location: e.target.value })}
                  placeholder="Location"
                  className="w-full bg-transparent py-3 text-ink outline-none placeholder:text-ink-400"
                />
              </label>
              <button type="submit" className="btn-primary px-6 py-3">Search jobs</button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-ink-400">Popular:</span>
              {quick.map((q) => (
                <Link
                  key={q.value}
                  to={`/jobs?jobType=${q.value}`}
                  className="rounded-full border border-white/20 px-3 py-1 font-medium text-ink-200 transition-colors hover:border-white hover:text-white"
                >
                  {q.label}
                </Link>
              ))}
            </div>

            {!loading && total > 0 && (
              <p className="mt-8 flex items-center gap-2 text-sm font-medium text-ink-200">
                <span className="h-2 w-2 rounded-full bg-mint-500" />
                {total} open {total === 1 ? 'role' : 'roles'} right now
              </p>
            )}
          </div>

          <div className="flex justify-center lg:justify-end">
            <PipelineCard />
          </div>
        </div>
      </section>

      <section className="page py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold">Latest openings</h2>
            <p className="mt-1 text-ink-500">Freshly posted by recruiters on JobNest.</p>
          </div>
          <Link to="/jobs" className="btn-outline hidden sm:inline-flex">Browse all jobs</Link>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">{[...Array(4)].map((_, i) => <JobCardSkeleton key={i} />)}</div>
        ) : jobs.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No openings yet"
            text="Recruiters haven't posted any jobs yet. Check back soon, or post the first one."
            action={<Link to="/register" className="btn-primary">Create a recruiter account</Link>}
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">{jobs.map((job) => <JobCard key={job._id} job={job} />)}</div>
        )}

        <Link to="/jobs" className="btn-outline mt-6 w-full sm:hidden">Browse all jobs</Link>
      </section>

      {!user && (
        <section className="page pb-4">
          <div className="grid overflow-hidden rounded-2xl border border-ink-200 bg-white md:grid-cols-2">
            <div className="p-8 md:p-10">
              <Briefcase className="h-7 w-7 text-brand-500" />
              <h3 className="mt-4 text-2xl font-extrabold">Looking for work</h3>
              <p className="mt-2 text-ink-500">
                Build a profile with your skills and resume link, apply with a cover letter, and see whether you were shortlisted.
              </p>
              <Link to="/register" className="btn-primary mt-6">Sign up as a job seeker</Link>
            </div>
            <div className="border-t border-ink-200 bg-marigold-50 p-8 md:border-l md:border-t-0 md:p-10">
              <Building2 className="h-7 w-7 text-ink" />
              <h3 className="mt-4 text-2xl font-extrabold">Hiring for your team</h3>
              <p className="mt-2 text-ink-700">
                Post a role, review every applicant in one panel, and move candidates from applied to hired.
              </p>
              <Link to="/register" className="btn-dark mt-6">Sign up as a recruiter</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Home;
