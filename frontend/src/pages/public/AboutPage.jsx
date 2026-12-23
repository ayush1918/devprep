import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '40px 24px 56px' }}>
      <div style={{ maxWidth: 720, marginBottom: 28, paddingBottom: 18, borderBottom: '1px solid var(--border-subtle)' }}>
        <Badge variant="accent">System Overview</Badge>
        <h1 style={{ fontSize: 28, marginTop: 10 }}>About DevPrep</h1>
        <p className="text-muted mt-2" style={{ fontSize: 14.5 }}>
          DevPrep is a structured developer learning and technical interview preparation environment for Java Full Stack engineering.
        </p>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 24 }}>
        <div className="panel" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 12 }}>Student Workspace</h3>
          <div className="list-panel">
            {[
              'Sequential 14-course Java Full Stack roadmap',
              'Documentation-style lessons with Java syntax highlighting & output',
              'Timed MCQ quizzes with answers withheld until submission',
              'Searchable interview Q&A with bookmarks and revision tracking',
              'Weekly learning telemetry and difficulty accuracy analytics'
            ].map((item) => (
              <div key={item} className="list-row" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 16, marginBottom: 12 }}>Admin Content Console</h3>
          <div className="list-panel">
            {[
              'Student & administrator role management',
              'Course, module, and lesson authoring',
              'Quiz timing, passing score, and difficulty configuration',
              '4-option MCQ authoring with post-submission explanations',
              'Interview question library curation across all 14 tracks'
            ].map((item) => (
              <div key={item} className="list-row" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, marginBottom: 12 }}>Architecture Stack</h3>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Technology</th>
                <th>Responsibility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Frontend</td>
                <td className="mono">React 18 · Router v6 · Axios · Recharts</td>
                <td>SPA routing, documentation reader, timed exam state, analytics charts</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Backend (Planned)</td>
                <td className="mono">Java · Spring Boot 3 · Spring Security · JWT</td>
                <td>Layered Controller → Service → Repository REST APIs &amp; RBAC</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Persistence (Planned)</td>
                <td className="mono">MySQL 8 · Hibernate · Spring Data JPA</td>
                <td>14 normalized relational tables with foreign keys &amp; indexes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/courses" className="btn btn-secondary">Browse Curriculum</Link>
        <Link to="/login" className="btn btn-primary">Sign In to Workspace</Link>
      </div>
    </div>
  );
}
