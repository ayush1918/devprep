import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { USE_MOCK_API, adminApi } from '../../services/apiService';
import { formatDateTime, formatLoginMethodLabel, formatShortDate } from '../../utils/dateFormat';
import Badge from '../../components/common/Badge';
import { LoadingSpinner } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';

export default function AdminDashboardPage() {
  const { users: mockUsers } = useAuth();
  const {
    courses: mockCourses,
    modules: mockModules,
    lessons: mockLessons,
    quizzes: mockQuizzes,
    questions: mockQuestions,
    interviewQuestions: mockInterviewQuestions,
    allEnrollments: mockEnrollments,
    allQuizAttempts: mockQuizAttempts
  } = useAppData();

  const [loading, setLoading] = useState(!USE_MOCK_API);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loginLogs, setLoginLogs] = useState([]);
  const [courses, setCourses] = useState([]);

  const loadBackendDashboard = useCallback(async () => {
    if (USE_MOCK_API) return;
    setLoading(true);
    setError('');
    try {
      const [statsRes, usersPage, logsPage, coursesList] = await Promise.all([
        adminApi.getStats(),
        adminApi.listUsers({ page: 0, size: 8 }),
        adminApi.getLoginLogs({ page: 0, size: 12 }),
        adminApi.listCourses()
      ]);
      setStats(statsRes);
      setRecentUsers(usersPage?.items || []);
      setLoginLogs(logsPage?.items || []);
      setCourses(coursesList || []);
    } catch (err) {
      setError(err?.message || 'Unable to load admin analytics from backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBackendDashboard();
  }, [loadBackendDashboard]);

  if (loading) {
    return <LoadingSpinner label="Loading admin console & login analytics..." />;
  }

  if (!USE_MOCK_API && error) {
    return (
      <ErrorState
        title="Admin API Unavailable"
        message={error}
        action={
          <button type="button" className="btn btn-primary btn-sm" onClick={loadBackendDashboard}>
            <RefreshCw size={13} /> Retry
          </button>
        }
      />
    );
  }

  const totalUsersCount = USE_MOCK_API ? mockUsers.length : Number(stats?.totalUsers ?? 0);
  const totalStudentsCount = USE_MOCK_API
    ? mockUsers.filter((u) => u.role === 'STUDENT').length
    : Number(stats?.totalStudents ?? 0);
  const activeStudentsCount = USE_MOCK_API
    ? mockUsers.filter((u) => u.role === 'STUDENT' && u.status === 'ACTIVE').length
    : Number(stats?.activeStudents ?? 0);

  const todayPrefix = new Date().toISOString().slice(0, 10);
  const activeTodayCount = USE_MOCK_API
    ? mockUsers.filter((u) => String(u.lastLoginAt || u.joinedAt || '').startsWith(todayPrefix)).length
    : Number(stats?.activeToday ?? 0);

  const totalCoursesCount = USE_MOCK_API ? mockCourses.length : Number(stats?.totalCourses ?? 0);
  const totalModulesCount = USE_MOCK_API ? mockModules.length : Number(stats?.totalModules ?? 0);
  const totalLessonsCount = USE_MOCK_API ? mockLessons.length : Number(stats?.totalLessons ?? 0);
  const totalQuizzesCount = USE_MOCK_API
    ? mockQuizzes.filter((q) => q.isActive).length
    : Number(stats?.totalQuizzes ?? 0);
  const totalAttemptsCount = USE_MOCK_API ? mockQuizAttempts.length : Number(stats?.totalQuizAttempts ?? 0);
  const totalMcqsCount = USE_MOCK_API ? mockQuestions.length : Number(stats?.totalQuestions ?? 0);
  const totalInterviewCount = USE_MOCK_API
    ? mockInterviewQuestions.length
    : Number(stats?.totalInterviewQuestions ?? 0);

  const contentDistribution = [
    { name: 'Courses', count: totalCoursesCount },
    { name: 'Modules', count: totalModulesCount },
    { name: 'Lessons', count: totalLessonsCount },
    { name: 'Quizzes', count: totalQuizzesCount },
    { name: 'MCQs', count: totalMcqsCount },
    { name: 'Interview Qs', count: totalInterviewCount }
  ];

  const displayUsers = USE_MOCK_API ? mockUsers.slice(0, 8) : recentUsers;
  const topCourses = (USE_MOCK_API ? mockCourses : courses).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="flex" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="page-title">Admin Console</h1>
            <Badge variant={USE_MOCK_API ? 'warning' : 'success'}>
              {USE_MOCK_API ? 'Offline Mock Mode' : 'Live Spring Boot + MySQL'}
            </Badge>
          </div>
          <p className="page-subtitle">
            Registered users, daily logins, login history, and curriculum inventory.
          </p>
        </div>
        <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
          {!USE_MOCK_API && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadBackendDashboard}>
              <RefreshCw size={13} /> Refresh
            </button>
          )}
          <Link to="/admin/users" className="btn btn-secondary btn-sm">
            Users &amp; Logs
          </Link>
          <Link to="/admin/courses" className="btn btn-primary btn-sm">
            Manage Courses
          </Link>
        </div>
      </div>

      {/* Compact Metric Strip */}
      <div className="metric-strip mb-4">
        <div className="metric-cell">
          <div className="metric-label">Total Users</div>
          <div className="metric-value">{totalUsersCount}</div>
          <div className="metric-sub">
            {totalStudentsCount} students · {activeStudentsCount} active
          </div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Active Today</div>
          <div className="metric-value">{activeTodayCount}</div>
          <div className="metric-sub">Unique accounts signed in today</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Curriculum Content</div>
          <div className="metric-value">{totalCoursesCount}</div>
          <div className="metric-sub">
            {totalModulesCount} modules · {totalLessonsCount} lessons
          </div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Quizzes &amp; Question Bank</div>
          <div className="metric-value">{totalMcqsCount + totalInterviewCount}</div>
          <div className="metric-sub">
            {totalQuizzesCount} quizzes · {totalAttemptsCount} submissions
          </div>
        </div>
      </div>

      {/* Analytics & Top Courses */}
      <div className="grid grid-2" style={{ marginTop: 18 }}>
        <section className="panel" style={{ padding: 16 }}>
          <div className="flex-between mb-4" style={{ marginBottom: 12 }}>
            <div>
              <h2 style={{ fontSize: 15 }}>Content Inventory</h2>
              <p className="text-muted" style={{ fontSize: 12 }}>Published entities across platform</p>
            </div>
            <Link to="/admin/lessons" className="text-sm" style={{ color: 'var(--accent)' }}>
              Lessons →
            </Link>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={contentDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11.5} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11.5} tickLine={false} width={30} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-medium)',
                    borderRadius: 6,
                    color: 'var(--text-primary)',
                    fontSize: 12
                  }}
                />
                <Bar dataKey="count" fill="var(--accent)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel" style={{ padding: 16 }}>
          <div className="flex-between mb-4" style={{ marginBottom: 12 }}>
            <div>
              <h2 style={{ fontSize: 15 }}>Top Curriculum Tracks</h2>
              <p className="text-muted" style={{ fontSize: 12 }}>Course tracks &amp; difficulty tiers</p>
            </div>
            <Link to="/admin/courses" className="text-sm" style={{ color: 'var(--accent)' }}>
              All courses →
            </Link>
          </div>
          <div className="list-panel">
            {topCourses.map((c) => {
              const lessonCount = USE_MOCK_API
                ? mockLessons.filter((l) =>
                    mockModules.some((m) => m.courseId === c.id && m.id === l.moduleId)
                  ).length
                : c.lessonCount ?? 0;
              const enrolledCount = USE_MOCK_API
                ? mockEnrollments.filter((e) => e.courseId === c.id).length
                : c.estimatedHours ?? 0;

              return (
                <div key={c.id} className="list-row" style={{ padding: '10px 12px' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{c.title}</div>
                    <div className="mono text-muted" style={{ fontSize: 11.5 }}>
                      {lessonCount} lessons · {USE_MOCK_API ? `${enrolledCount} enrolled` : `${c.estimatedHours || 0}h track`}
                    </div>
                  </div>
                  <Badge>{c.difficulty}</Badge>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Users Table */}
      <section className="mt-6">
        <div className="flex-between" style={{ marginBottom: 10 }}>
          <h2 style={{ fontSize: 15 }}>Recent User Accounts</h2>
          <Link to="/admin/users" className="text-sm" style={{ color: 'var(--accent)' }}>
            Manage all users →
          </Link>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Login Method</th>
                <th>Last Login</th>
                <th>Registered</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {displayUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-muted" style={{ textAlign: 'center', padding: 18 }}>
                    No registered users found yet.
                  </td>
                </tr>
              ) : (
                displayUsers.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.fullName}</td>
                    <td className="mono">{u.email}</td>
                    <td><Badge>{u.role}</Badge></td>
                    <td>
                      <Badge variant={u.authProvider === 'GOOGLE' ? 'accent' : 'neutral'}>
                        {formatLoginMethodLabel(u.authProvider)}
                      </Badge>
                    </td>
                    <td className="mono">{formatDateTime(u.lastLoginAt)}</td>
                    <td className="mono">{formatShortDate(u.createdAt || u.joinedAt)}</td>
                    <td>
                      <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'}>
                        {u.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Login History Table */}
      {!USE_MOCK_API && (
        <section className="mt-6">
          <div className="flex-between" style={{ marginBottom: 10 }}>
            <h2 style={{ fontSize: 15 }}>Recent Login Activity</h2>
            <Link to="/admin/users?tab=logs" className="text-sm" style={{ color: 'var(--accent)' }}>
              Full login history →
            </Link>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Login Method</th>
                  <th>Status</th>
                  <th>IP Address</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {loginLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-muted" style={{ textAlign: 'center', padding: 18 }}>
                      No login events recorded yet.
                    </td>
                  </tr>
                ) : (
                  loginLogs.map((log) => (
                    <tr key={log.id}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{log.fullName}</td>
                      <td className="mono">{log.email}</td>
                      <td>
                        <Badge variant={log.loginMethod === 'GOOGLE' ? 'accent' : 'neutral'}>
                          {formatLoginMethodLabel(log.loginMethod)}
                        </Badge>
                      </td>
                      <td><Badge variant="success">{log.status}</Badge></td>
                      <td className="mono text-muted">{log.ipAddress || '—'}</td>
                      <td className="mono">{formatDateTime(log.loggedInAt)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
