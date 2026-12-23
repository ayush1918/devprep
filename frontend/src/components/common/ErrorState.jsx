import React from 'react';
import { AlertTriangle, Inbox, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this resource right now. Please try again.',
  onRetry
}) {
  return (
    <div className="card flex-center" style={{ flexDirection: 'column', textAlign: 'center', padding: 40, gap: 12 }}>
      <div
        className="flex-center"
        style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-md)',
          background: 'var(--danger-bg)',
          color: 'var(--danger)'
        }}
      >
        <AlertTriangle size={24} />
      </div>
      <h3>{title}</h3>
      <p className="text-muted text-sm" style={{ maxWidth: 440 }}>
        {message}
      </p>
      {onRetry && (
        <button className="btn btn-secondary btn-sm mt-2" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'No items found', message = 'Try adjusting your filters or adding new content.', action }) {
  return (
    <div className="card flex-center" style={{ flexDirection: 'column', textAlign: 'center', padding: 44, gap: 10 }}>
      <div
        className="flex-center"
        style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-md)',
          background: 'var(--accent-subtle)',
          color: 'var(--accent)'
        }}
      >
        <Inbox size={24} />
      </div>
      <h3>{title}</h3>
      <p className="text-muted text-sm" style={{ maxWidth: 420 }}>
        {message}
      </p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function UnauthorizedPage() {
  return (
    <div className="container flex-center" style={{ minHeight: '75vh' }}>
      <div className="card flex-center" style={{ flexDirection: 'column', textAlign: 'center', padding: 44, maxWidth: 480, gap: 12 }}>
        <ShieldAlert size={36} color="var(--danger)" />
        <h2>Access Restricted (403)</h2>
        <p className="text-muted text-sm">
          You do not have permission to view this section. Please switch to an authorized role or return to your portal.
        </p>
        <Link to="/" className="btn btn-primary mt-2">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="container flex-center" style={{ minHeight: '75vh' }}>
      <div className="card flex-center" style={{ flexDirection: 'column', textAlign: 'center', padding: 44, maxWidth: 480, gap: 12 }}>
        <span className="badge badge-accent">404</span>
        <h2>Page Not Found</h2>
        <p className="text-muted text-sm">
          The page or learning resource you requested does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary mt-2">
          Go to Landing Page
        </Link>
      </div>
    </div>
  );
}
