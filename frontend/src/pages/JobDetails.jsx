import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [message, setMessage] = useState('');
  const [showApplyForm, setShowApplyForm] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        setJob(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    setMessage('');
    try {
      await api.post(`/applications/${id}`, { coverLetter });
      setMessage('Application submitted successfully!');
      setShowApplyForm(false);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to apply.');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <p className="text-center mt-16 text-gray-500">Loading job details...</p>;
  if (!job) return <p className="text-center mt-16 text-gray-500">Job not found.</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
            <p className="text-gray-500 mt-1">
              {job.company} · {job.location}
            </p>
          </div>
          <span className="text-xs bg-primary-50 text-primary-600 px-3 py-1 rounded-full font-medium">
            {job.jobType}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {job.skillsRequired?.map((skill) => (
            <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
              {skill}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 text-sm">
          <div>
            <p className="text-gray-400">Experience</p>
            <p className="text-gray-700 font-medium">{job.experienceRequired}</p>
          </div>
          <div>
            <p className="text-gray-400">Vacancies</p>
            <p className="text-gray-700 font-medium">{job.vacancies}</p>
          </div>
          {job.salaryMin > 0 && (
            <div>
              <p className="text-gray-400">Salary</p>
              <p className="text-gray-700 font-medium">
                ₹{job.salaryMin.toLocaleString()} - ₹{job.salaryMax.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-gray-800 mb-2">Job Description</h3>
          <p className="text-gray-600 text-sm whitespace-pre-line">{job.description}</p>
        </div>

        {message && (
          <div className="bg-primary-50 text-primary-700 text-sm p-3 rounded-lg mt-6">{message}</div>
        )}

        {(!user || user.role === 'jobseeker') && (
          <div className="mt-6">
            {!showApplyForm ? (
              <button
                onClick={() => (user ? setShowApplyForm(true) : navigate('/login'))}
                className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700"
              >
                Apply Now
              </button>
            ) : (
              <form onSubmit={handleApply} className="space-y-3">
                <textarea
                  placeholder="Write a short cover letter (optional)"
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  disabled={applying}
                  className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
                >
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
