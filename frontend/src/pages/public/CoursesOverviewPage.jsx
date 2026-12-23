import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import { EmptyState } from '../../components/common/ErrorState';

export default function CoursesOverviewPage() {
  const { courses, modules, lessons, isEnrolled, enrollInCourse } = useAppData();
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [phase, setPhase] = useState('All');

  const phases = useMemo(() => ['All', ...new Set(courses.map((c) => c.trackPhase))], [courses]);

  const filtered = useMemo(() => {
    return courses
      .filter((c) => c.isPublished)
      .filter((c) => (difficulty === 'All' ? true : c.difficulty === difficulty))
      .filter((c) => (phase === 'All' ? true : c.trackPhase === phase))
      .filter((c) =>
        `${c.title} ${c.shortDescription} ${c.category}`.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => a.roadmapOrder - b.roadmapOrder);
  }, [courses, difficulty, phase, search]);

  return (
    <div className="container" style={{ padding: '32px 24px 56px' }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Java Full Stack Curriculum</h1>
          <p className="page-subtitle">
            All 14 core modules ordered from Java foundations to persistence, Spring Boot, and React.
          </p>
        </div>
        <span className="mono text-muted" style={{ fontSize: 12.5 }}>
          Showing {filtered.length} of {courses.length} courses
        </span>
      </div>

      {/* Filter Bar */}
      <div className="panel mb-4" style={{ padding: 12 }}>
        <div className="grid grid-3" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              placeholder="Filter courses (e.g. Spring Boot, JPA, SQL)..."
              style={{ paddingLeft: 32 }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-select" value={phase} onChange={(e) => setPhase(e.target.value)}>
            {phases.map((p) => (
              <option key={p} value={p}>
                {p === 'All' ? 'All Roadmap Phases' : p}
              </option>
            ))}
          </select>
          <select className="form-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No matching courses" message="Adjust your search query or filters." />
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Course</th>
                <th>Phase</th>
                <th>Difficulty</th>
                <th>Modules / Lessons</th>
                <th>Hours</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((course) => {
                const courseMods = modules.filter((m) => m.courseId === course.id);
                const modIds = new Set(courseMods.map((m) => m.id));
                const lessonCount = lessons.filter((l) => modIds.has(l.moduleId)).length;
                const enrolled = isAuthenticated && isEnrolled(course.id);

                return (
                  <tr key={course.id}>
                    <td className="mono">{String(course.roadmapOrder).padStart(2, '0')}</td>
                    <td style={{ maxWidth: 380 }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{course.title}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{course.shortDescription}</div>
                    </td>
                    <td>{course.trackPhase}</td>
                    <td><Badge>{course.difficulty}</Badge></td>
                    <td className="mono">
                      {courseMods.length}m / {lessonCount}l
                    </td>
                    <td className="mono">{course.estimatedHours}h</td>
                    <td style={{ textAlign: 'right' }}>
                      {isAuthenticated ? (
                        <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                          <Link to={`/student/courses/${course.id}`} className="btn btn-primary btn-sm">
                            {enrolled ? 'Continue' : 'Open'}
                          </Link>
                          {!enrolled && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => enrollInCourse(course.id)}
                            >
                              Enroll
                            </button>
                          )}
                        </div>
                      ) : (
                        <Link to="/login" className="btn btn-secondary btn-sm">
                          Sign in
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
