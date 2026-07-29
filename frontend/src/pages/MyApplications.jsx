import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const statusColors = {
  pending: 'bg-yellow-50 text-yellow-700',
  shortlisted: 'bg-blue-50 text-blue-700',
  rejected: 'bg-red-50 text-red-700',
  hired: 'bg-green-50 text-green-700',
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const { data } = await api.get('/applications/my-applications');
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this application?')) return;
    try {
      await api.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-center mt-16 text-gray-500">Loading applications...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Applications</h1>

      {applications.length === 0 ? (
        <p className="text-gray-500 text-sm">You haven't applied to any jobs yet.</p>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app._id}
              className="bg-white border border-gray-200 rounded-xl p-5 flex justify-between items-center"
            >
              <div>
                <Link to={`/jobs/${app.job?._id}`} className="font-semibold text-gray-800 hover:text-primary-600">
                  {app.job?.title}
                </Link>
                <p className="text-sm text-gray-500">
                  {app.job?.company} · {app.job?.location}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${statusColors[app.status]}`}>
                  {app.status}
                </span>
                {app.status === 'pending' && (
                  <button
                    onClick={() => handleWithdraw(app._id)}
                    className="text-red-500 text-sm font-medium"
                  >
                    Withdraw
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
