import React from 'react';

const VARIANT_MAP = {
  Easy: 'badge-success',
  Beginner: 'badge-success',
  Medium: 'badge-warning',
  Intermediate: 'badge-blue',
  Hard: 'badge-danger',
  Advanced: 'badge-accent',
  ACTIVE: 'badge-success',
  INACTIVE: 'badge-danger',
  REVISED: 'badge-success',
  PENDING: 'badge-warning',
  ADMIN: 'badge-accent',
  STUDENT: 'badge-blue'
};

export default function Badge({ children, variant }) {
  const resolvedClass = variant ? `badge-${variant}` : VARIANT_MAP[children] || 'badge-neutral';
  return <span className={`badge ${resolvedClass}`}>{children}</span>;
}
