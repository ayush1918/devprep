import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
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
import Badge from '../../components/common/Badge';
import ProgressReportSection from '../../components/analytics/ProgressReportSection';

export default function ProgressAnalyticsPage() {
  const {
    courses,
    completedLessonIds,
    lessons,
    quizAttempts,
    bookmarks,
    weeklyActivity,
    getCourseProgress
  } = useAppData();

  const quizTrendData = useMemo(() => {
    return [...quizAttempts]
      .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt))
      .map((a, idx) => ({
        label: `#${idx + 1} ${a.topic}`,
        title: a.quizTitle,
        score: a.score,
        date: String(a.submittedAt || '').slice(0, 10)
      }));
  }, [quizAttempts]);

  const difficultyBreakdown = useMemo(() => {
    const groups = { Easy: [], Medium: [], Hard: [] };
    quizAttempts.forEach((a) => {
      if (groups[a.difficulty]) groups[a.difficulty].push(a.score);
    });
    return [
      {
        level: 'Easy',
        avg: groups.Easy.length
          ? Math.round(groups.Easy.reduce((s, v) => s + v, 0) / groups.Easy.length)
          : 0,
        attempts: groups.Easy.length
      },
      {
        level: 'Medium',
        avg: groups.Medium.length
          ? Math.round(groups.Medium.reduce((s, v) => s + v, 0) / groups.Medium.length)
          : 0,
        attempts: groups.Medium.length
      },
      {
        level: 'Hard',
        avg: groups.Hard.length
          ? Math.round(groups.Hard.reduce((s, v) => s + v, 0) / groups.Hard.length)
          : 0,
        attempts: groups.Hard.length
      }
    ];
  }, [quizAttempts]);

  const totalCompletion =
    lessons.length > 0 ? Math.round((completedLessonIds.size / lessons.length) * 100) : 0;
  const avgScore =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((s, a) => s + a.score, 0) / quizAttempts.length)
      : 0;
  const passRate = quizAttempts.length
    ? Math.round((quizAttempts.filter((a) => a.passed).length / quizAttempts.length) * 100)
    : 0;
  const revisedCount = bookmarks.filter((b) => b.revisionStatus === 'REVISED').length;

  const tooltipStyle = {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-medium)',
    borderRadius: 6,
    color: 'var(--text-primary)',
    fontSize: 12
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Progress Analytics &amp; Report Graphs</h1>
          <p className="page-subtitle">
            Real course mastery, roadmap phase progress, weekly study minutes, and quiz score trends.
          </p>
        </div>
        <Link to="/roadmap" className="btn btn-secondary btn-sm">
          Open 19-Stage Map
        </Link>
      </div>

      <div className="metric-strip mb-4">
        <div className="metric-cell">
          <div className="metric-label">Curriculum Mastery</div>
          <div className="metric-value">{totalCompletion}%</div>
          <div className="metric-sub">{completedLessonIds.size}/{lessons.length} lessons</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Average Quiz Score</div>
          <div className="metric-value">{quizAttempts.length ? `${avgScore}%` : '—'}</div>
          <div className="metric-sub">{quizAttempts.length} attempts</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Quiz Pass Rate</div>
          <div className="metric-value">{quizAttempts.length ? `${passRate}%` : '—'}</div>
          <div className="metric-sub">70% threshold</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Bookmarks Revised</div>
          <div className="metric-value">
            {bookmarks.length ? Math.round((revisedCount / bookmarks.length) * 100) : 0}%
          </div>
          <div className="metric-sub">{revisedCount}/{bookmarks.length} items</div>
        </div>
      </div>

      <ProgressReportSection
        courses={courses}
        getCourseProgress={getCourseProgress}
        chartHeight={240}
        marginTop={18}
      />

      <div className="grid grid-2" style={{ marginTop: 18 }}>
        <div className="panel" style={{ padding: 16 }}>
          <h2 style={{ fontSize: 15 }}>Weekly Study Minutes</h2>
          <p className="text-muted text-sm mb-4">
            Total logged this week: {weeklyActivity.currentWeekMinutes} min
          </p>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={weeklyActivity.days}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11.5} tickLine={false} width={32} />
                <Tooltip
                  formatter={(value) => [`${value} min`, 'Studied']}
                  contentStyle={tooltipStyle}
                />
                <Bar dataKey="minutes" fill="var(--accent)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel" style={{ padding: 16 }}>
          <h2 style={{ fontSize: 15 }}>Quiz Score Trend (%)</h2>
          <p className="text-muted text-sm mb-4">Progression across submitted quiz attempts</p>
          {quizTrendData.length === 0 ? (
            <div
              style={{
                height: 220,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-app)',
                padding: 16,
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>No quiz attempts yet</div>
              <p className="text-muted text-sm mt-2">
                Submit a timed quiz to plot your real score progression graph.
              </p>
            </div>
          ) : (
            <div style={{ width: '100%', height: 220 }}>
              <ResponsiveContainer>
                <AreaChart data={quizTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11.5} domain={[0, 100]} tickLine={false} width={32} />
                  <Tooltip
                    formatter={(value, _name, item) => [`${value}% (${item.payload.date})`, item.payload.title]}
                    contentStyle={tooltipStyle}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="var(--accent)"
                    strokeWidth={2}
                    fill="var(--accent-subtle)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: 18 }}>
        <div className="panel" style={{ padding: 16 }}>
          <h2 style={{ fontSize: 15, marginBottom: 12 }}>Accuracy by Difficulty</h2>
          <div className="list-panel">
            {difficultyBreakdown.map((d) => (
              <div key={d.level} className="list-row" style={{ display: 'block', padding: '10px 14px' }}>
                <div className="flex-between" style={{ marginBottom: 6 }}>
                  <div className="flex" style={{ gap: 8, alignItems: 'center' }}>
                    <Badge>{d.level}</Badge>
                    <span className="text-muted" style={{ fontSize: 12 }}>{d.attempts} attempts</span>
                  </div>
                  <span className="mono" style={{ fontSize: 12.5 }}>
                    {d.attempts > 0 ? `${d.avg}%` : '—'}
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${d.avg}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: 16 }}>
          <h2 style={{ fontSize: 15, marginBottom: 12 }}>Recommended Focus Areas</h2>
          <div className="list-panel">
            {[
              {
                topic: 'Spring Security & Stateless JWT',
                reason: 'Review OncePerRequestFilter and SecurityFilterChain configuration.'
              },
              {
                topic: 'Microservices Resilience4j & Saga',
                reason: 'High-frequency topic in backend Java interviews.'
              },
              {
                topic: 'Hibernate N+1 Query Prevention',
                reason: 'Practice JOIN FETCH and @EntityGraph examples.'
              }
            ].map((rec) => (
              <div key={rec.topic} className="list-row" style={{ display: 'block', padding: '10px 14px' }}>
                <div style={{ fontWeight: 600, fontSize: 13.5 }}>{rec.topic}</div>
                <div className="text-muted text-sm mt-2">{rec.reason}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
