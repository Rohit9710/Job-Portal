import React from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

const NotFound = () => (
  <div className="page max-w-2xl py-20">
    <EmptyState title="We can't find that page" text="The link may be broken, or the page may have moved." action={<Link to="/" className="btn-primary">Go to home</Link>} />
  </div>
);

export default NotFound;
