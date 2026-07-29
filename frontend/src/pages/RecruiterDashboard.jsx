import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedJob, setExpandedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  const fetchMyJobs = async () => {
    try {
      const { data } = await api.get('/jobs/recruiter/my-jobs');
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const toggleApplicants = async (jobId) => {
    if (expandedJob === jobId) {
      setExpandedJob(null);
      return;
    }
    setExpandedJob(jobId);
    setLoadingApplicants(true);
    try {
      const { data } = await api.get(`/applications/job/${jobId}`);
      setApplicants(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingApplicants(false);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      await api.put(`/applications/${applicationId}/status`, { status });
      setApplicants((prev) =>
        prev.map((a) => (a._id === applicationId ? { ...a, status } : a))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm('Delete this job posting?')) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-center mt-16 text-gray-500">Loading dashboard...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Your Job Postings</h1>
        <Link
          to="/recruiter/post-job"
          className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700"
        >
          + Post New Job
        </Link>
      </div>

      {jobs.length === 0 ? (
        <p className="text-gray-500 text-sm">You haven't posted any jobs yet.</p>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job._id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{job.title}</h3>
                  <p className="text-sm text-gray-500">
                    {job.location} · {job.jobType} · {job.status}
                  </p>
                </div>
                <div className="flex gap-3 text-sm">
                  <button
                    onClick={() => toggleApplicants(job._id)}
                    className="text-primary-600 font-medium"
                  >
                    {expandedJob === job._id ? 'Hide' : 'View'} Applicants ({job.applicantsCount})
                  </button>
                  <button onClick={() => deleteJob(job._id)} className="text-red-500 font-medium">
                    Delete
                  </button>
                </div>
              </div>

              {expandedJob === job._id && (
                <div className="mt-4 border-t border-gray-100 pt-4">
                  {loadingApplicants ? (
                    <p className="text-sm text-gray-500">Loading applicants...</p>
                  ) : applicants.length === 0 ? (
                    <p className="text-sm text-gray-500">No applicants yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {applicants.map((app) => (
                        <div
                          key={app._id}
                          className="flex justify-between items-center bg-gray-50 rounded-lg p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              {app.applicant?.name}
                            </p>
                            <p className="text-xs text-gray-500">{app.applicant?.email}</p>
                          </div>
                          <select
                            value={app.status}
                            onChange={(e) => updateStatus(app._id, e.target.value)}
                            className="text-xs border border-gray-300 rounded-lg px-2 py-1"
                          >
                            <option value="pending">Pending</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="rejected">Rejected</option>
                            <option value="hired">Hired</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
