import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="card">
      <div className="flex-between" style={{ alignItems: 'flex-start' }}>
        <div>
          <span className="metric-label">{title}</span>
          <div className="metric-value">{value}</div>
          {subtitle && <div className="metric-sub">{subtitle}</div>}
        </div>
        {Icon && <Icon size={17} color="var(--text-muted)" />}
      </div>
    </div>
  );
}
