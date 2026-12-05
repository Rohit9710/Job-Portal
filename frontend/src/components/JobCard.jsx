import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Users } from 'lucide-react';
import CompanyAvatar from './CompanyAvatar';
import { timeAgo, formatSalary } from '../utils/format';

const JobCard = ({ job, preview = false }) => {
  const Wrapper = preview ? 'div' : Link;
  const props = preview ? {} : { to: `/jobs/${job._id}` };
  const salary = formatSalary(job.salaryMin, job.salaryMax);

  return (
    <Wrapper
      {...props}
      className="group flex gap-4 rounded-2xl border border-ink-200 bg-white p-5 transition-colors hover:border-brand-500"
    >
      <CompanyAvatar name={job.company || 'Company'} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold group-hover:text-brand-600">{job.title || 'Job title'}</h3>
            <p className="text-sm font-medium text-ink-500">{job.company || 'Company name'}</p>
          </div>
          <span className="shrink-0 rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
            {job.jobType}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location || 'Location'}</span>
          {salary && <span className="font-semibold text-ink-700">{salary}</span>}
          {job.createdAt && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{timeAgo(job.createdAt)}</span>}
          {!preview && (
            <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" />{job.applicantsCount || 0} applied</span>
          )}
        </div>

        {job.skillsRequired?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.skillsRequired.slice(0, 5).map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        )}
      </div>
    </Wrapper>
  );
};

export default JobCard;
