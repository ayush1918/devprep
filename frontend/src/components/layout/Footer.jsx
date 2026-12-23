import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
        padding: '22px 0',
        marginTop: 'auto'
      }}
    >
      <div className="container flex-between" style={{ flexWrap: 'wrap', gap: 16 }}>
        <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
          <Terminal size={15} color="var(--accent)" />
          <span style={{ fontWeight: 600, fontSize: 13.5 }}>DevPrep</span>
          <span className="text-muted" style={{ fontSize: 12.5 }}>
            — Java Full Stack Learning &amp; Interview Preparation
          </span>
        </div>

        <div className="flex text-muted" style={{ gap: 20, fontSize: 12.5, flexWrap: 'wrap' }}>
          <Link to="/courses">Curriculum</Link>
          <Link to="/about">Architecture</Link>
          <Link to="/login">Sign in</Link>
          <span>© {new Date().getFullYear()} DevPrep</span>
        </div>
      </div>
    </footer>
  );
}
