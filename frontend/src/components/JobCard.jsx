import React from 'react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <Link
      to={`/jobs/${job._id}`}
      className="block bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-primary-300 transition"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{job.title}</h3>
          <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
        </div>
        <span className="text-xs bg-primary-50 text-primary-600 px-3 py-1 rounded-full font-medium">
          {job.jobType}
        </span>
      </div>

      <p className="text-sm text-gray-600 mt-3 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {job.skillsRequired?.slice(0, 4).map((skill) => (
          <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4 text-xs text-gray-400">
        <span>{job.applicantsCount || 0} applicants</span>
        {job.salaryMin > 0 && (
          <span>₹{job.salaryMin.toLocaleString()} - ₹{job.salaryMax.toLocaleString()}</span>
        )}
      </div>
    </Link>
  );
};

export default JobCard;
