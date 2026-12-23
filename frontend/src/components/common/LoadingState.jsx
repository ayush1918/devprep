import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading DevPrep...' }) {
  return (
    <div className="flex-center" style={{ flexDirection: 'column', gap: 12, padding: '48px 16px' }}>
      <Loader2
        size={26}
        style={{
          color: 'var(--accent)',
          animation: 'spin 0.9s linear infinite'
        }}
      />
      <span className="text-muted text-sm">{label}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function SkeletonCardGrid({ count = 3 }) {
  return (
    <div className="grid grid-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="skeleton" style={{ height: 18, width: '40%' }} />
          <div className="skeleton" style={{ height: 24, width: '78%' }} />
          <div className="skeleton" style={{ height: 48, width: '100%' }} />
          <div className="skeleton" style={{ height: 10, width: '100%' }} />
        </div>
      ))}
    </div>
  );
}
