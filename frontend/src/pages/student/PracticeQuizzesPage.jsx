import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Search } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Badge from '../../components/common/Badge';
import { EmptyState } from '../../components/common/ErrorState';

export default function PracticeQuizzesPage() {
  const { quizzes, questions, quizAttempts } = useAppData();
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const topics = useMemo(() => ['All', ...new Set(quizzes.map((q) => q.topic))], [quizzes]);

  const filteredQuizzes = useMemo(() => {
    return quizzes
      .filter((q) => q.isActive)
      .filter((q) => (topicFilter === 'All' ? true : q.topic === topicFilter))
      .filter((q) => (difficultyFilter === 'All' ? true : q.difficulty === difficultyFilter))
      .filter((q) => `${q.title} ${q.topic} ${q.description}`.toLowerCase().includes(search.toLowerCase()));
  }, [quizzes, topicFilter, difficultyFilter, search]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Practice &amp; Assessments</h1>
          <p className="page-subtitle">
            Timed technical MCQs. Correct answers and explanations remain hidden until submission.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="panel mb-4" style={{ padding: 12 }}>
        <div className="grid grid-3" style={{ gap: 10 }}>
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: 32 }}
              placeholder="Search assessments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="form-select" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Topics' : t}
              </option>
            ))}
          </select>
          <select className="form-select" value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {filteredQuizzes.length === 0 ? (
        <EmptyState title="No quizzes match your filters" message="Reset topic or difficulty filters." />
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Assessment</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Questions</th>
                <th>Time Limit</th>
                <th>Best Score</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuizzes.map((quiz) => {
                const qCount = questions.filter((qn) => qn.quizId === quiz.id).length;
                const past = quizAttempts.filter((a) => a.quizId === quiz.id);
                const bestScore = past.length > 0 ? Math.max(...past.map((p) => p.score)) : null;

                return (
                  <tr key={quiz.id}>
                    <td style={{ maxWidth: 360 }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{quiz.title}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{quiz.description}</div>
                    </td>
                    <td>{quiz.topic}</td>
                    <td><Badge>{quiz.difficulty}</Badge></td>
                    <td className="mono">{qCount}</td>
                    <td className="mono">{quiz.timeLimitMinutes}m</td>
                    <td className="mono">
                      {bestScore !== null ? (
                        <span style={{ color: 'var(--success)' }}>{bestScore}%</span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Link
                        to={`/student/quizzes/${quiz.id}/take`}
                        className={`btn btn-sm ${qCount === 0 ? 'btn-secondary' : 'btn-primary'}`}
                        style={{ pointerEvents: qCount === 0 ? 'none' : 'auto' }}
                      >
                        <Play size={13} /> {qCount === 0 ? 'Empty' : 'Start'}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Quiz History Table */}
      <div className="mt-6">
        <h2 style={{ fontSize: 16, marginBottom: 12 }}>Attempt History</h2>
        {quizAttempts.length === 0 ? (
          <EmptyState title="No attempts yet" message="Complete an assessment above to view results and explanations." />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Assessment</th>
                  <th>Topic</th>
                  <th>Difficulty</th>
                  <th>Score</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th style={{ textAlign: 'right' }}>Review</th>
                </tr>
              </thead>
              <tbody>
                {quizAttempts.map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{a.quizTitle}</td>
                    <td>{a.topic}</td>
                    <td><Badge>{a.difficulty}</Badge></td>
                    <td className="mono">
                      <strong>{a.score}%</strong> ({a.correctCount}/{a.totalQuestions})
                    </td>
                    <td>
                      <Badge variant={a.passed ? 'success' : 'danger'}>
                        {a.passed ? 'PASSED' : 'FAILED'}
                      </Badge>
                    </td>
                    <td className="mono">{new Date(a.submittedAt).toLocaleDateString()}</td>
                    <td style={{ textAlign: 'right' }}>
                      <Link to={`/student/quizzes/results/${a.id}`} className="btn btn-secondary btn-sm">
                        View Answers
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
