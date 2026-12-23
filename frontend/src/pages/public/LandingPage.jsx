import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import CodeBlock from '../../components/common/CodeBlock';

const PREVIEW_CODE = `public record StudentKey(long id, String email) {}

Map<StudentKey, Integer> scores = new HashMap<>();
scores.put(new StudentKey(1L, "aarav@devprep.io"), 94);
System.out.println("Score: " + scores.get(new StudentKey(1L, "aarav@devprep.io")));`;

export default function LandingPage() {
  const { courses, interviewQuestions, quizzes, getCourseProgress } = useAppData();
  const { isAuthenticated, isAdmin, loginAsGuest } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [previewDone, setPreviewDone] = useState(true);

  const handleGuestLaunch = () => {
    loginAsGuest();
    showToast({
      title: 'Guest Mode enabled',
      message: 'Your learning progress is saved locally in this browser.',
      type: 'info'
    });
    navigate('/student/dashboard');
  };

  const phases = [
    { name: 'Phase 1: Java Foundations', ids: [1, 2] },
    { name: 'Phase 2: Persistence & Databases', ids: [3, 4, 5, 10] },
    { name: 'Phase 3: Spring Ecosystem', ids: [6, 7, 8] },
    { name: 'Phase 4: Distributed Systems', ids: [9] },
    { name: 'Phase 5: Modern Frontend', ids: [11, 12, 13, 14] }
  ];

  const featuredCourses = courses.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section style={{ borderBottom: '1px solid var(--border-subtle)', padding: '56px 0 48px' }}>
        <div className="container">
          <div style={{ maxWidth: 680 }}>
            <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span className="badge badge-accent">Java Full Stack</span>
              <span className="mono text-muted" style={{ fontSize: 12 }}>
                14 modules · Timed quizzes · Interview library
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.15, fontWeight: 700, letterSpacing: '-0.03em' }}>
              Become a Better Java Developer.
            </h1>

            <p className="text-muted" style={{ fontSize: 16, marginTop: 14, maxWidth: 580, lineHeight: 1.65 }}>
              Learn concepts, practice technical questions and prepare for real developer interviews.
            </p>

            <div className="flex" style={{ gap: 12, marginTop: 24, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link
                to={isAuthenticated ? (isAdmin ? '/admin/dashboard' : '/student/dashboard') : '/register'}
                className="btn btn-primary btn-lg"
              >
                {isAuthenticated ? 'Open Workspace' : 'Start Learning'}
                <ArrowRight size={16} />
              </Link>
              <Link to="/roadmap" className="btn btn-secondary btn-lg">
                Explore Roadmap
              </Link>
            </div>

            {!isAuthenticated && (
              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  onClick={handleGuestLaunch}
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '4px 2px', color: 'var(--text-secondary)', fontSize: 13 }}
                >
                  Want to look around first?{' '}
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    Launch Workspace in Guest Mode
                  </span>
                  <ArrowRight size={14} style={{ color: 'var(--accent)' }} />
                </button>
              </div>
            )}
          </div>

          {/* Real Learning Workspace Preview */}
          <div
            style={{
              marginTop: 36,
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              overflow: 'hidden'
            }}
          >
            {/* Mock Editor/Docs Bar */}
            <div
              className="flex-between"
              style={{
                padding: '9px 14px',
                background: 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: 12
              }}
            >
              <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
                <Terminal size={14} color="var(--accent)" />
                <span className="mono">devprep / core-java / hashmap-internals</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ padding: '2px 8px', fontSize: 12 }}
                onClick={() => setPreviewDone((d) => !d)}
              >
                <CheckCircle2 size={13} color={previewDone ? 'var(--success)' : 'var(--text-muted)'} />
                {previewDone ? 'Completed' : 'Mark as completed'}
              </button>
            </div>

            <div className="landing-preview-grid">
              {/* Left Syllabus Preview */}
              <div style={{ padding: 14, borderRight: '1px solid var(--border-subtle)', background: 'var(--bg-app)' }}>
                <div className="text-muted" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>
                  Core Java
                </div>
                {[
                  { title: 'JVM Memory Model', active: false, done: true },
                  { title: 'Polymorphism & Interfaces', active: false, done: true },
                  { title: 'HashMap Internals', active: true, done: previewDone },
                  { title: 'Java Streams API', active: false, done: false }
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      padding: '6px 8px',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: 12.5,
                      marginBottom: 2,
                      background: item.active ? 'var(--bg-elevated)' : 'transparent',
                      color: item.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      borderLeft: item.active ? '2px solid var(--accent)' : '2px solid transparent',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span>{item.title}</span>
                    {item.done && <CheckCircle2 size={12} color="var(--success)" />}
                  </div>
                ))}
              </div>

              {/* Center Documentation Preview */}
              <div style={{ padding: '18px 22px' }}>
                <div className="flex" style={{ gap: 8, alignItems: 'center', marginBottom: 6 }}>
                  <span className="badge">Collections Framework</span>
                  <span className="mono text-muted" style={{ fontSize: 11.5 }}>25 min read</span>
                </div>
                <h2 style={{ fontSize: 18 }}>HashMap Internals &amp; hashCode/equals Contract</h2>
                <p className="text-muted text-sm mt-2">
                  HashMap stores entries in buckets indexed by a perturbed hash. When collisions reach TREEIFY_THRESHOLD (8), buckets convert from linked lists into balanced Red-Black Trees.
                </p>
                <CodeBlock code={PREVIEW_CODE} language="java" filename="HashMapContract.java" />
                <div className="doc-output" style={{ marginBottom: 0 }}>
                  <div className="doc-output-header">Output</div>
                  <div className="doc-output-body">Score: 94</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Java Full Stack Roadmap (roadmap.sh inspired) */}
      <section style={{ borderBottom: '1px solid var(--border-subtle)', padding: '44px 0' }}>
        <div className="container">
          <div className="flex-between mb-4" style={{ flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 22 }}>Java Full Stack Learning Roadmap</h2>
              <p className="text-muted text-sm mt-2">
                Five sequential phases from JVM fundamentals to distributed Spring Boot services and React.
              </p>
            </div>
            <div className="flex" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {isAuthenticated && (() => {
                const totals = courses.reduce(
                  (acc, c) => {
                    const p = getCourseProgress(c.id);
                    return { completed: acc.completed + p.completed, total: acc.total + p.total };
                  },
                  { completed: 0, total: 0 }
                );
                const pct = totals.total > 0 ? Math.round((totals.completed / totals.total) * 100) : 0;
                return (
                  <span className="badge badge-accent mono">
                    {totals.completed}/{totals.total} lessons · {pct}%
                  </span>
                );
              })()}
              <Link to="/roadmap" className="btn btn-secondary btn-sm">
                Open 19-Stage Map <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="list-panel">
            {phases.map((phase, idx) => {
              const phaseCourses = phase.ids
                .map((id) => courses.find((c) => c.id === id))
                .filter(Boolean);
              const phaseTotals = phaseCourses.reduce(
                (acc, c) => {
                  const p = getCourseProgress(c.id);
                  return { completed: acc.completed + p.completed, total: acc.total + p.total };
                },
                { completed: 0, total: 0 }
              );
              const phasePct =
                isAuthenticated && phaseTotals.total > 0
                  ? Math.round((phaseTotals.completed / phaseTotals.total) * 100)
                  : 0;

              return (
                <div
                  key={phase.name}
                  className="list-row"
                  style={{ flexWrap: 'wrap', alignItems: 'center', padding: '14px 18px', gap: 14 }}
                >
                  <div style={{ minWidth: 240 }}>
                    <div className="flex-between" style={{ gap: 8 }}>
                      <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent)' }}>
                        0{idx + 1}
                      </span>
                      {isAuthenticated && (
                        <span
                          className="mono"
                          style={{
                            fontSize: 11,
                            color: phasePct === 100 ? 'var(--success)' : 'var(--text-muted)'
                          }}
                        >
                          {phaseTotals.completed}/{phaseTotals.total} · {phasePct}%
                        </span>
                      )}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{phase.name}</div>
                    {isAuthenticated && (
                      <div className="progress-track" style={{ height: 4, marginTop: 6 }}>
                        <div
                          className="progress-fill"
                          style={{
                            width: `${phasePct}%`,
                            background: phasePct === 100 ? 'var(--success)' : 'var(--accent)'
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex" style={{ flexWrap: 'wrap', gap: 8, flex: 1 }}>
                    {phaseCourses.map((c) => {
                      const prog = isAuthenticated ? getCourseProgress(c.id) : { completed: 0, total: 0, percent: 0 };
                      const isDone = isAuthenticated && prog.percent === 100;
                      const inProgress = isAuthenticated && prog.completed > 0 && prog.percent < 100;
                      return (
                        <Link
                          key={c.id}
                          to={isAuthenticated ? `/student/courses/${c.id}` : '/courses'}
                          style={{
                            position: 'relative',
                            overflow: 'hidden',
                            padding: '6px 10px 8px',
                            borderRadius: 'var(--radius-xs)',
                            border: isDone
                              ? '1px solid var(--success-border)'
                              : inProgress
                              ? '1px solid var(--accent-border)'
                              : '1px solid var(--border-medium)',
                            background: 'var(--bg-elevated)',
                            fontSize: 12.5,
                            color: 'var(--text-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6
                          }}
                        >
                          <span className="mono text-muted" style={{ fontSize: 11 }}>#{c.roadmapOrder}</span>
                          <span>{c.title}</span>
                          {isAuthenticated && prog.total > 0 && (
                            <span
                              className="mono"
                              style={{
                                fontSize: 10.5,
                                fontWeight: 600,
                                color: isDone
                                  ? 'var(--success)'
                                  : inProgress
                                  ? 'var(--accent)'
                                  : 'var(--text-dim)'
                              }}
                            >
                              {isDone ? '✓' : `${prog.percent}%`}
                            </span>
                          )}
                          {isAuthenticated && prog.percent > 0 && (
                            <span
                              style={{
                                position: 'absolute',
                                left: 0,
                                bottom: 0,
                                height: 2,
                                width: `${prog.percent}%`,
                                background: isDone ? 'var(--success)' : 'var(--accent)'
                              }}
                            />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses Table */}
      <section style={{ borderBottom: '1px solid var(--border-subtle)', padding: '44px 0' }}>
        <div className="container">
          <div className="flex-between mb-4" style={{ flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 22 }}>Featured Courses</h2>
              <p className="text-muted text-sm mt-2">Structured syllabus modules with Java examples and progress tracking.</p>
            </div>
            <Link to="/courses" className="text-sm" style={{ color: 'var(--accent)', fontWeight: 500 }}>
              Browse all {courses.length} courses →
            </Link>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Step</th>
                  <th>Course</th>
                  <th>Track Phase</th>
                  <th>Level</th>
                  <th>Est. Time</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {featuredCourses.map((course) => (
                  <tr key={course.id}>
                    <td className="mono">{String(course.roadmapOrder).padStart(2, '0')}</td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{course.title}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{course.shortDescription}</div>
                    </td>
                    <td>{course.trackPhase}</td>
                    <td><Badge>{course.difficulty}</Badge></td>
                    <td className="mono">{course.estimatedHours}h</td>
                    <td style={{ textAlign: 'right' }}>
                      <Link
                        to={isAuthenticated ? `/student/courses/${course.id}` : '/login'}
                        className="btn btn-secondary btn-sm"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Practice & Interview Preparation */}
      <section style={{ padding: '44px 0 56px' }}>
        <div className="container">
          <div className="grid grid-2">
            <div className="panel" style={{ padding: 20 }}>
              <div className="flex-between mb-4">
                <div>
                  <h3 style={{ fontSize: 16 }}>Timed MCQ Assessments</h3>
                  <p className="text-muted text-sm">Topic-wise Easy, Medium &amp; Hard quizzes</p>
                </div>
                <Link to={isAuthenticated ? '/student/quizzes' : '/login'} className="text-sm" style={{ color: 'var(--accent)' }}>
                  Practice →
                </Link>
              </div>
              <div className="list-panel">
                {quizzes.slice(0, 4).map((q) => (
                  <div key={q.id} className="list-row" style={{ padding: '10px 12px' }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{q.title}</div>
                      <div className="mono text-muted" style={{ fontSize: 11.5 }}>{q.topic} · {q.timeLimitMinutes}m</div>
                    </div>
                    <Badge>{q.difficulty}</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel" style={{ padding: 20 }}>
              <div className="flex-between mb-4">
                <div>
                  <h3 style={{ fontSize: 16 }}>Technical Interview Library</h3>
                  <p className="text-muted text-sm">Searchable Q&amp;A with bookmarks &amp; revision status</p>
                </div>
                <Link to={isAuthenticated ? '/student/interview-prep' : '/login'} className="text-sm" style={{ color: 'var(--accent)' }}>
                  Explore →
                </Link>
              </div>
              <div className="list-panel">
                {interviewQuestions.slice(0, 4).map((iq) => (
                  <div key={iq.id} className="list-row" style={{ padding: '10px 12px' }}>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{iq.question}</div>
                      <div className="mono text-muted" style={{ fontSize: 11.5 }}>{iq.technology} · {iq.topic}</div>
                    </div>
                    <Badge>{iq.difficulty}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .landing-preview-grid {
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr);
        }
        @media (max-width: 820px) {
          .landing-preview-grid {
            grid-template-columns: 1fr;
          }
          .landing-preview-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
          }
        }
      `}</style>
    </div>
  );
}
