import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, MapPin } from 'lucide-react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import ApplicationTrack from '../components/ApplicationTrack';
import CompanyAvatar from '../components/CompanyAvatar';
import EmptyState from '../components/EmptyState';
import { Skeleton } from '../components/Skeleton';
import { timeAgo } from '../utils/format';

const MyApplications = () => {
  const toast = useToast();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/my-applications').then(({ data }) => setApplications(data)).catch(() => toast.error('Could not load your applications.')).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const withdraw = async (app) => {
    if (!window.confirm(`Withdraw your application for "${app.job?.title}"?`)) return;
    try {
      await api.delete(`/applications/${app._id}`);
      setApplications((prev) => prev.filter((a) => a._id !== app._id));
      toast.success('Application withdrawn.');
    } catch (err) {
      toast.error('Could not withdraw the application.');
    }
  };

  return (
    <div className="page max-w-4xl py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">My applications</h1>
      <p className="mt-1 text-ink-500">Follow each application from applied to hired.</p>

      <div className="mt-8 space-y-4">
        {loading ? (
          [...Array(3)].map((_, i) => <Skeleton key={i} className="h-36 w-full rounded-2xl" />)
        ) : applications.length === 0 ? (
          <EmptyState icon={FileText} title="No applications yet" text="Find a role you like and apply. It takes about a minute." action={<Link to="/jobs" className="btn-primary">Browse jobs</Link>} />
        ) : (
          applications.map((app) => (
            <div key={app._id} className="panel p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <CompanyAvatar name={app.job?.company || '?'} />
                  <div className="min-w-0">
                    <Link to={`/jobs/${app.job?._id}`} className="block truncate text-lg font-bold hover:text-brand-600">{app.job?.title || 'Job removed'}</Link>
                    <p className="flex flex-wrap items-center gap-x-3 text-sm text-ink-500">
                      <span>{app.job?.company}</span>
                      {app.job?.location && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{app.job.location}</span>}
                      <span>Applied {timeAgo(app.createdAt)}</span>
                    </p>
                  </div>
                </div>
                <ApplicationTrack status={app.status} />
              </div>
              {app.status === 'pending' && (
                <div className="mt-4 border-t border-ink-100 pt-3">
                  <button onClick={() => withdraw(app)} className="text-sm font-semibold text-coral-700 hover:underline">Withdraw application</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyApplications;
