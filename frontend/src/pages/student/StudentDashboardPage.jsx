import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Edit2, FileUp, Flame, Target, X } from 'lucide-react';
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
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import { LoadingSpinner } from '../../components/common/LoadingState';
import { EmptyState, ErrorState } from '../../components/common/ErrorState';
import ProgressReportSection from '../../components/analytics/ProgressReportSection';

function formatMinutes(totalMins) {
  const mins = Math.max(0, Math.round(totalMins || 0));
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export default function StudentDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const {
    courses,
    modules,
    lessons,
    enrollments,
    completedLessonIds,
    streakInfo,
    weeklyActivity,
    weeklyGoalMinutes,
    updateWeeklyGoalMinutes,
    quizAttempts,
    bookmarks,
    interviewQuestions,
    getCourseProgress
  } = useAppData();
  const { showToast } = useToast();

  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(String(weeklyGoalMinutes));

  const enrolledCourseItems = useMemo(() => {
    return courses
      .filter((c) => enrollments.some((e) => e.courseId === c.id))
      .sort((a, b) => a.roadmapOrder - b.roadmapOrder)
      .map((course) => {
        const prog = getCourseProgress(course.id);
        const courseModules = modules
          .filter((m) => m.courseId === course.id)
          .sort((a, b) => a.orderIndex - b.orderIndex);

        let nextLesson = null;
        let currentModule = courseModules[0] || null;

        for (const mod of courseModules) {
          const modLessons = lessons
            .filter((l) => l.moduleId === mod.id)
            .sort((a, b) => a.orderIndex - b.orderIndex);
          const incomplete = modLessons.find((l) => !completedLessonIds.has(l.id));
          if (incomplete) {
            nextLesson = incomplete;
            currentModule = mod;
            break;
          }
        }

        if (!nextLesson && courseModules.length > 0) {
          currentModule = courseModules[courseModules.length - 1];
        }

        return {
          course,
          prog,
          currentModule,
          nextLesson
        };
      });
  }, [courses, enrollments, modules, lessons, completedLessonIds, getCourseProgress]);

  const currentTrackLabel = useMemo(() => {
    const activeInProgress = enrolledCourseItems.find((item) => item.prog.percent < 100);
    if (activeInProgress) {
      return `${user?.targetRole || 'Java Full Stack'} · ${activeInProgress.course.trackPhase}`;
    }
    return user?.targetRole || 'Java Full Stack Developer';
  }, [enrolledCourseItems, user]);

  const avgQuizScore = useMemo(() => {
    if (quizAttempts.length === 0) return null;
    return Math.round(quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length);
  }, [quizAttempts]);

  const revisedInterviewCount = useMemo(
    () =>
      bookmarks.filter(
        (b) => b.itemType === 'INTERVIEW_QUESTION' && b.revisionStatus === 'REVISED'
      ).length,
    [bookmarks]
  );

  const bookmarkedInterviewCount = useMemo(
    () => bookmarks.filter((b) => b.itemType === 'INTERVIEW_QUESTION').length,
    [bookmarks]
  );

  if (authLoading) {
    return <LoadingSpinner label="Loading student workspace..." />;
  }

  if (!user) {
    return (
      <ErrorState
        title="Unable to load student profile"
        message="Authentication details are unavailable. Please sign in again."
      />
    );
  }

  const completedWeekMinutes = weeklyActivity.currentWeekMinutes;
  const remainingGoalMinutes = Math.max(0, weeklyGoalMinutes - completedWeekMinutes);
  const goalPercent =
    weeklyGoalMinutes > 0
      ? Math.min(100, Math.round((completedWeekMinutes / weeklyGoalMinutes) * 100))
      : 0;

  const handleSaveGoal = (e) => {
    e.preventDefault();
    const numeric = Number(goalInput);
    if (!Number.isFinite(numeric) || numeric < 15 || numeric > 2400) {
      showToast({
        title: 'Invalid weekly target',
        message: 'Enter a target between 15 and 2400 minutes.',
        type: 'error'
      });
      return;
    }
    const saved = updateWeeklyGoalMinutes(numeric);
    setGoalInput(String(saved));
    setEditingGoal(false);
    showToast({
      title: 'Weekly goal updated',
      message: `Target set to ${formatMinutes(saved)} per week.`,
      type: 'success'
    });
  };

  return (
    <div>
      {/* 1. Header */}
      <div className="page-header">
        <div>
          <div className="flex" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="page-title">{user.fullName}</h1>
            <span
              className="badge"
              style={{
                borderColor: streakInfo.currentStreak > 0 ? 'var(--accent-border)' : 'var(--border-subtle)',
                color: streakInfo.currentStreak > 0 ? 'var(--accent)' : 'var(--text-muted)'
              }}
              title={
                streakInfo.lastActiveDate
                  ? `Last active: ${streakInfo.lastActiveDate} (${streakInfo.totalActiveDays} active days)`
                  : 'Complete a lesson or quiz to start a streak'
              }
            >
              <Flame size={12} />
              <span className="mono">
                {streakInfo.currentStreak}-day streak
              </span>
            </span>
          </div>
          <p className="page-subtitle">{currentTrackLabel}</p>
        </div>

        <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
          <Link to="/student/study-files" className="btn btn-secondary btn-sm">
            <FileUp size={14} /> Upload PDF / File
          </Link>
          <Link to="/student/quizzes" className="btn btn-secondary btn-sm">
            Practice Quizzes
          </Link>
          <Link to="/student/learning" className="btn btn-primary btn-sm">
            Open Roadmap <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* 2. Statistics Strip (100% Real Derived Data) */}
      <div className="metric-strip mb-4">
        <div className="metric-cell">
          <div className="metric-label">Enrolled Courses</div>
          <div className="metric-value">{enrolledCourseItems.length}</div>
          <div className="metric-sub">of {courses.length} curriculum tracks</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Lessons Completed</div>
          <div className="metric-value">{completedLessonIds.size}</div>
          <div className="metric-sub">of {lessons.length} total lessons</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Average Quiz Score</div>
          <div className="metric-value">{avgQuizScore !== null ? `${avgQuizScore}%` : '—'}</div>
          <div className="metric-sub">
            {quizAttempts.length > 0 ? `${quizAttempts.length} attempts logged` : 'No attempts yet'}
          </div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Interview Questions Revised</div>
          <div className="metric-value">{revisedInterviewCount}</div>
          <div className="metric-sub">
            of {interviewQuestions.length} total · {bookmarkedInterviewCount} saved
          </div>
        </div>
      </div>

      {/* 3. Visual Progress Report */}
      <section style={{ marginTop: 16 }}>
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: 8 }}>
          <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
            <h2 style={{ fontSize: 16 }}>Progress Report</h2>
            <span className="badge badge-accent mono">
              {lessons.length > 0
                ? `${Math.round((completedLessonIds.size / lessons.length) * 100)}% mastery`
                : '0% mastery'}
            </span>
          </div>
          <Link to="/student/analytics" className="text-sm" style={{ color: 'var(--accent)' }}>
            Full Analytics →
          </Link>
        </div>

        <ProgressReportSection
          courses={courses}
          getCourseProgress={getCourseProgress}
          chartHeight={200}
          marginTop={10}
        />
      </section>

      {/* Main Two-Column Workspace */}
      <div className="dashboard-workspace-grid">
        {/* Left Column: Continue Learning + Weekly Learning Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* 3. Continue Learning */}
          <section className="panel" style={{ padding: 16 }}>
            <div className="flex-between" style={{ marginBottom: 12 }}>
              <div>
                <h2 style={{ fontSize: 15 }}>Continue Learning</h2>
                <p className="text-muted" style={{ fontSize: 12 }}>
                  Resume your next incomplete lesson across enrolled courses
                </p>
              </div>
              <Link to="/student/learning" className="text-sm" style={{ color: 'var(--accent)' }}>
                All courses →
              </Link>
            </div>

            {enrolledCourseItems.length === 0 ? (
              <EmptyState
                title="No enrolled courses yet"
                message="Enroll in a Java Full Stack track from the roadmap to start tracking your lessons."
                action={
                  <Link to="/student/learning" className="btn btn-primary btn-sm">
                    Browse Roadmap
                  </Link>
                }
              />
            ) : (
              <div className="list-panel">
                {enrolledCourseItems.map(({ course, prog, currentModule, nextLesson }) => {
                  const targetUrl = nextLesson
                    ? `/student/courses/${course.id}/lessons/${nextLesson.id}`
                    : `/student/courses/${course.id}`;

                  return (
                    <div
                      key={course.id}
                      className="list-row"
                      style={{ flexWrap: 'wrap', gap: 12, padding: '12px 14px', alignItems: 'center' }}
                    >
                      <div style={{ flex: '1 1 250px', minWidth: 0 }}>
                        <div className="flex-between" style={{ gap: 8, marginBottom: 4 }}>
                          <Link
                            to={`/student/courses/${course.id}`}
                            style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}
                          >
                            {course.title}
                          </Link>
                          <span className="mono text-muted" style={{ fontSize: 11.5 }}>
                            {prog.completed}/{prog.total} · {prog.percent}%
                          </span>
                        </div>

                        <div className="progress-track" style={{ marginBottom: 6 }}>
                          <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
                        </div>

                        <div className="text-muted" style={{ fontSize: 12 }}>
                          <span>{currentModule ? currentModule.title : 'Syllabus'}</span>
                          {' · '}
                          <span style={{ color: 'var(--text-secondary)' }}>
                            {nextLesson ? `Next: ${nextLesson.title}` : 'All lessons completed'}
                          </span>
                        </div>
                      </div>

                      <Link to={targetUrl} className="btn btn-secondary btn-sm">
                        {nextLesson ? 'Continue Learning' : 'Review Course'}
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 4. Weekly Learning Activity */}
          <section className="panel" style={{ padding: 16 }}>
            <div className="flex-between" style={{ marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h2 style={{ fontSize: 15 }}>Weekly Learning Activity</h2>
                <p className="text-muted" style={{ fontSize: 12 }}>
                  Actual study minutes logged from completed lessons &amp; quiz attempts
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div className="mono" style={{ fontSize: 18, fontWeight: 600 }}>
                  {formatMinutes(weeklyActivity.currentWeekMinutes)}
                </div>
                <div className="text-muted" style={{ fontSize: 11.5 }}>
                  {weeklyActivity.hasPreviousWeekData && weeklyActivity.percentChange !== null ? (
                    <span
                      style={{
                        color:
                          weeklyActivity.percentChange >= 0 ? 'var(--success)' : 'var(--warning)'
                      }}
                    >
                      {weeklyActivity.percentChange >= 0 ? '+' : ''}
                      {weeklyActivity.percentChange}% vs last week (
                      {formatMinutes(weeklyActivity.previousWeekMinutes)})
                    </span>
                  ) : (
                    'No activity recorded last week'
                  )}
                </div>
              </div>
            </div>

            {weeklyActivity.currentWeekMinutes === 0 ? (
              <div
                style={{
                  padding: '22px 16px',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-app)',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 500 }}>No study minutes logged this week yet</div>
                <p className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>
                  Complete a lesson or submit a timed quiz to record minutes on today&apos;s activity chart.
                </p>
              </div>
            ) : (
              <div style={{ width: '100%', height: 190 }}>
                <ResponsiveContainer>
                  <BarChart data={weeklyActivity.days}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                    <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={11.5} tickLine={false} width={32} />
                    <Tooltip
                      formatter={(value) => [`${value} min`, 'Studied']}
                      contentStyle={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-medium)',
                        borderRadius: 6,
                        fontSize: 12,
                        color: 'var(--text-primary)'
                      }}
                    />
                    <Bar dataKey="minutes" radius={[3, 3, 0, 0]}>
                      {weeklyActivity.days.map((entry) => (
                        <Cell
                          key={entry.date}
                          fill={entry.isToday || entry.minutes > 0 ? 'var(--accent)' : 'var(--bg-hover)'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Learning Goals + Recent Quiz Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* 6. Learning Goals */}
          <section className="panel" style={{ padding: 16 }}>
            <div className="flex-between" style={{ marginBottom: 12 }}>
              <div className="flex" style={{ alignItems: 'center', gap: 8 }}>
                <Target size={15} color="var(--accent)" />
                <h2 style={{ fontSize: 15 }}>Weekly Study Goal</h2>
              </div>

              {!editingGoal && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setGoalInput(String(weeklyGoalMinutes));
                    setEditingGoal(true);
                  }}
                >
                  <Edit2 size={12} /> Edit Target
                </button>
              )}
            </div>

            {editingGoal ? (
              <form
                onSubmit={handleSaveGoal}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-app)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 12
                }}
              >
                <label className="form-label" htmlFor="weekly-goal-input">
                  Target minutes per week (15–2400)
                </label>
                <div className="flex gap-2" style={{ marginTop: 6 }}>
                  <input
                    id="weekly-goal-input"
                    type="number"
                    min={15}
                    max={2400}
                    required
                    className="form-control"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" aria-label="Save target">
                    <Check size={14} /> Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setEditingGoal(false)}
                    aria-label="Cancel editing"
                  >
                    <X size={14} />
                  </button>
                </div>
              </form>
            ) : null}

            <div className="flex-between mono" style={{ fontSize: 12.5, marginBottom: 6 }}>
              <span>
                {formatMinutes(completedWeekMinutes)} completed
              </span>
              <span className="text-muted">
                Target: {formatMinutes(weeklyGoalMinutes)} ({goalPercent}%)
              </span>
            </div>

            <div className="progress-track" style={{ height: 6, marginBottom: 10 }}>
              <div className="progress-fill" style={{ width: `${goalPercent}%` }} />
            </div>

            <div className="flex-between text-muted" style={{ fontSize: 12 }}>
              <span>
                {remainingGoalMinutes > 0
                  ? `${formatMinutes(remainingGoalMinutes)} remaining this week`
                  : 'Weekly target achieved'}
              </span>
              <span className="mono">{streakInfo.totalActiveDays} active days total</span>
            </div>
          </section>

          {/* 5. Recent Quiz Results */}
          <section className="panel" style={{ padding: 16 }}>
            <div className="flex-between" style={{ marginBottom: 12 }}>
              <div>
                <h2 style={{ fontSize: 15 }}>Recent Quiz Results</h2>
                <p className="text-muted" style={{ fontSize: 12 }}>Latest assessment attempts</p>
              </div>
              <Link to="/student/quizzes" className="text-sm" style={{ color: 'var(--accent)' }}>
                View All →
              </Link>
            </div>

            {quizAttempts.length === 0 ? (
              <EmptyState
                title="No quiz attempts yet"
                message="Take a timed assessment to benchmark your readiness."
                action={
                  <Link to="/student/quizzes" className="btn btn-primary btn-sm">
                    Browse Quizzes
                  </Link>
                }
              />
            ) : (
              <div className="list-panel">
                {quizAttempts.slice(0, 4).map((attempt) => (
                  <Link
                    key={attempt.id}
                    to={`/student/quizzes/results/${attempt.id}`}
                    className="list-row list-row-interactive"
                    style={{ padding: '10px 14px' }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{attempt.quizTitle}</div>
                      <div className="mono text-muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                        {new Date(attempt.submittedAt).toLocaleDateString()} · {attempt.correctCount}/
                        {attempt.totalQuestions} correct
                      </div>
                    </div>
                    <div className="flex" style={{ alignItems: 'center', gap: 8, flexShrink: 0 }}>
                      <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>
                        {attempt.score}%
                      </span>
                      <Badge variant={attempt.passed ? 'success' : 'danger'}>
                        {attempt.passed ? 'PASSED' : 'FAILED'}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <style>{`
        .dashboard-workspace-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 16px;
          align-items: start;
          margin-top: 16px;
        }
        @media (max-width: 1040px) {
          .dashboard-workspace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
