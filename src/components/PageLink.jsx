import React from 'react';
import { Link } from 'react-router-dom';
import { pagePath } from '../config/site';

// Internal link that points straight at the page's final URL (see pagePath).
export default function PageLink({ to, ...props }) {
  return <Link to={pagePath(to)} {...props} />;
}
