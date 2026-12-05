import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import EmptyState from '../components/EmptyState';
import { JobCardSkeleton } from '../components/Skeleton';

const types = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'];

const JobList = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    location: searchParams.get('location') || '',
    jobType: searchParams.get('jobType') || '',
  });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const update = (patch) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };

  // Search as you type (debounced) so the list always matches the filters
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const params = { ...filters, page, limit: 8 };
        Object.keys(params).forEach((k) => !params[k] && delete params[k]);
        const { data } = await api.get('/jobs', { params });
        setJobs(data.jobs);
        setPages(data.pages);
        setTotal(data.total);
      } catch (err) {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [filters, page]);

  const hasFilters = filters.keyword || filters.location || filters.jobType;

  return (
    <div className="page py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Browse jobs</h1>
      <p className="mt-1 text-ink-500">{loading ? 'Searching…' : `${total} ${total === 1 ? 'job' : 'jobs'} found`}</p>

      <div className="mt-6 grid gap-2 rounded-2xl border border-ink-200 bg-white p-2 md:grid-cols-[1fr_14rem]">
        <label className="flex items-center gap-2 px-3">
          <Search className="h-5 w-5 text-ink-400" />
          <span className="sr-only">Search by title, company or skill</span>
          <input
            value={filters.keyword}
            onChange={(e) => update({ keyword: e.target.value })}
            placeholder="Search by title, company or skill"
            className="w-full bg-transparent py-3 outline-none placeholder:text-ink-400"
          />
        </label>
        <label className="flex items-center gap-2 border-t border-ink-100 px-3 md:border-l md:border-t-0">
          <MapPin className="h-5 w-5 text-ink-400" />
          <span className="sr-only">Location</span>
          <input
            value={filters.location}
            onChange={(e) => update({ location: e.target.value })}
            placeholder="Location"
            className="w-full bg-transparent py-3 outline-none placeholder:text-ink-400"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {types.map((t) => {
          const active = filters.jobType === t;
          return (
            <button
              key={t}
              onClick={() => update({ jobType: active ? '' : t })}
              aria-pressed={active}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                active ? 'border-brand-500 bg-brand-500 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-ink-400'
              }`}
            >
              {t}
            </button>
          );
        })}
        {hasFilters && (
          <button onClick={() => update({ keyword: '', location: '', jobType: '' })} className="ml-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {loading ? (
          [...Array(4)].map((_, i) => <JobCardSkeleton key={i} />)
        ) : jobs.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No jobs match your search"
            text="Try a shorter keyword, a different location, or clear the filters."
          />
        ) : (
          jobs.map((job) => <JobCard key={job._id} job={job} />)
        )}
      </div>

      {pages > 1 && !loading && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button className="btn-outline px-3" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-3 text-sm font-semibold text-ink-600">Page {page} of {pages}</span>
          <button className="btn-outline px-3" disabled={page === pages} onClick={() => setPage(page + 1)} aria-label="Next page">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default JobList;
