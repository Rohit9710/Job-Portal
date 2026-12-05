import React from 'react';

export const Skeleton = ({ className = '' }) => <div className={`animate-pulse rounded-md bg-ink-100 ${className}`} />;

export const JobCardSkeleton = () => (
  <div className="panel flex gap-4 p-5">
    <Skeleton className="h-12 w-12 rounded-xl" />
    <div className="flex-1 space-y-3">
      <Skeleton className="h-5 w-1/2" />
      <Skeleton className="h-4 w-1/3" />
      <div className="flex gap-2">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-16" />
      </div>
    </div>
  </div>
);
