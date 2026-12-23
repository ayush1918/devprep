import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import { EmptyState } from '../../components/common/ErrorState';

export default function MyLearningPage() {
  const { courses, isEnrolled, enrollInCourse, getCourseProgress } = useAppData();
  const { showToast } = useToast();
  const [viewFilter, setViewFilter] = useState('ALL');

  const orderedCourses = useMemo(
    () => [...courses].sort((a, b) => a.roadmapOrder - b.roadmapOrder),
    [courses]
  );

  const phases = useMemo(() => {
    const grouped = {};
    for (const c of orderedCourses) {
      if (viewFilter === 'ENROLLED' && !isEnrolled(c.id)) continue;
      if (viewFilter === 'COMPLETED' && getCourseProgress(c.id).percent < 100) continue;
      if (!grouped[c.trackPhase]) grouped[c.trackPhase] = [];
      grouped[c.trackPhase].push(c);
    }
    return Object.entries(grouped);
  }, [orderedCourses, viewFilter, isEnrolled, getCourseProgress]);

  const mapProgressSummary = useMemo(() => {
    const groupedAll = {};
    let totalLessons = 0;
    let totalCompleted = 0;
    for (const c of orderedCourses) {
      const prog = getCourseProgress(c.id);
      totalLessons += prog.total;
      totalCompleted += prog.completed;
      if (!groupedAll[c.trackPhase]) {
        groupedAll[c.trackPhase] = { name: c.trackPhase, completed: 0, total: 0, tracks: 0 };
      }
      groupedAll[c.trackPhase].completed += prog.completed;
      groupedAll[c.trackPhase].total += prog.total;
      groupedAll[c.trackPhase].tracks += 1;
    }
    const phaseStats = Object.values(groupedAll).map((p) => ({
      ...p,
      percent: p.total > 0 ? Math.round((p.completed / p.total) * 100) : 0
    }));
    const overallPercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
    return { totalLessons, totalCompleted, overallPercent, phaseStats };
  }, [orderedCourses, getCourseProgress]);

  const handleEnroll = (course) => {
    enrollInCourse(course.id);
    showToast({
      title: 'Enrolled',
      message: `${course.title} added to your learning plan.`,
      type: 'success'
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Learning Roadmap</h1>
          <p className="page-subtitle">
            Structured 5-phase progression across all 14 Java Full Stack modules.
          </p>
        </div>

        <div className="tab-bar">
          {[
            { id: 'ALL', label: `All (${courses.length})` },
            { id: 'ENROLLED', label: 'Enrolled' },
            { id: 'COMPLETED', label: 'Completed' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab-btn ${viewFilter === tab.id ? 'active' : ''}`}
              onClick={() => setViewFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Connected Phase Progress Map Summary */}
      <div className="panel mb-4" style={{ padding: '14px 18px' }}>
        <div className="flex-between" style={{ gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
          <div>
            <span style={{ fontWeight: 600, fontSize: 13.5 }}>Roadmap Completion</span>
            <span className="mono text-muted" style={{ fontSize: 12, marginLeft: 10 }}>
              {mapProgressSummary.totalCompleted}/{mapProgressSummary.totalLessons} lessons completed
            </span>
          </div>
          <span className="mono" style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)' }}>
            {mapProgressSummary.overallPercent}%
          </span>
        </div>
        <div className="progress-track" style={{ marginBottom: 14 }}>
          <div className="progress-fill" style={{ width: `${mapProgressSummary.overallPercent}%` }} />
        </div>

        <div className="grid grid-5-phases" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {mapProgressSummary.phaseStats.map((phase, idx) => (
            <div
              key={phase.name}
              style={{
                padding: '9px 11px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-app)',
                border: phase.percent === 100
                  ? '1px solid var(--success-border)'
                  : phase.completed > 0
                  ? '1px solid var(--accent-border)'
                  : '1px solid var(--border-subtle)'
              }}
            >
              <div className="flex-between mono" style={{ fontSize: 11 }}>
                <span style={{ color: phase.percent === 100 ? 'var(--success)' : 'var(--accent)' }}>
                  0{idx + 1}
                </span>
                <span className="text-muted">{phase.completed}/{phase.total}</span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {phase.name.replace(/^Phase \d+:\s*/, '')}
              </div>
              <div className="progress-track" style={{ height: 4, marginTop: 6 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${phase.percent}%`,
                    background: phase.percent === 100 ? 'var(--success)' : 'var(--accent)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex-between" style={{ marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Progress Report Graph (%)</span>
            <span className="mono text-muted" style={{ fontSize: 11.5 }}>Completion across 5 learning phases</span>
          </div>
          <div style={{ width: '100%', height: 150 }}>
            <ResponsiveContainer>
              <BarChart
                data={mapProgressSummary.phaseStats.map((p, idx) => ({
                  shortLabel: `Phase ${idx + 1}`,
                  label: p.name.replace(/^Phase \d+:\s*/, ''),
                  percent: p.percent,
                  completed: p.completed,
                  total: p.total
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="shortLabel" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11.5} domain={[0, 100]} tickLine={false} width={32} />
                <Tooltip
                  formatter={(value, _name, item) => [
                    `${value}% (${item.payload.completed}/${item.payload.total} lessons)`,
                    item.payload.label
                  ]}
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 6,
                    color: 'var(--text-primary)',
                    fontSize: 12
                  }}
                />
                <Bar dataKey="percent" radius={[3, 3, 0, 0]}>
                  {mapProgressSummary.phaseStats.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.percent === 100 ? 'var(--success)' : 'var(--accent)'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {phases.length === 0 ? (
        <EmptyState title="No courses in this view" message="Switch to All to enroll or complete lessons." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {phases.map(([phaseName, phaseCourses], pIdx) => (
            <section key={phaseName}>
              <div className="flex-between" style={{ marginBottom: 8 }}>
                <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>
                    0{pIdx + 1}
                  </span>
                  <h2 style={{ fontSize: 15 }}>{phaseName}</h2>
                </div>
                <span className="mono text-muted" style={{ fontSize: 12 }}>
                  {phaseCourses.length} tracks
                </span>
              </div>

              <div className="list-panel">
                {phaseCourses.map((course) => {
                  const enrolled = isEnrolled(course.id);
                  const prog = getCourseProgress(course.id);
                  return (
                    <div
                      key={course.id}
                      className="list-row"
                      style={{ flexWrap: 'wrap', gap: 14, padding: '14px 16px' }}
                    >
                      <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                        <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span className="mono text-muted" style={{ fontSize: 11.5 }}>
                            #{String(course.roadmapOrder).padStart(2, '0')}
                          </span>
                          <Link
                            to={`/student/courses/${course.id}`}
                            style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-primary)' }}
                          >
                            {course.title}
                          </Link>
                          <Badge>{course.difficulty}</Badge>
                          {prog.percent === 100 && (
                            <span className="badge badge-success">
                              <CheckCircle2 size={11} /> Done
                            </span>
                          )}
                        </div>
                        <p className="text-muted" style={{ fontSize: 12.5 }}>{course.shortDescription}</p>
                      </div>

                      <div style={{ width: 170 }}>
                        <div className="flex-between mono text-muted" style={{ fontSize: 11.5, marginBottom: 5 }}>
                          <span>{prog.completed}/{prog.total} lessons</span>
                          <span>{prog.percent}%</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {!enrolled && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleEnroll(course)}
                          >
                            Enroll
                          </button>
                        )}
                        <Link to={`/student/courses/${course.id}`} className="btn btn-primary btn-sm">
                          {enrolled ? 'Continue' : 'Open'}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
