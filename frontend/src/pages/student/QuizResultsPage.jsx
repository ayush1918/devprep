import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Badge from '../../components/common/Badge';
import CodeBlock from '../../components/common/CodeBlock';
import { EmptyState } from '../../components/common/ErrorState';

export default function QuizResultsPage() {
  const { attemptId } = useParams();
  const { quizAttempts, questions } = useAppData();

  const attempt = quizAttempts.find((a) => a.id === Number(attemptId));
  if (!attempt) {
    return (
      <EmptyState
        title="Assessment attempt not found"
        message="Unable to load results for this attempt."
        action={<Link to="/student/quizzes" className="btn btn-primary btn-sm">Back to Quizzes</Link>}
      />
    );
  }

  const mins = Math.floor(attempt.timeSpentSeconds / 60);
  const secs = attempt.timeSpentSeconds % 60;

  return (
    <div>
      <div className="flex-between mb-4" style={{ flexWrap: 'wrap', gap: 10 }}>
        <Link to="/student/quizzes" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> Practice &amp; Assessments
        </Link>
        <Link to={`/student/quizzes/${attempt.quizId}/take`} className="btn btn-primary btn-sm">
          <RotateCcw size={13} /> Retake Assessment
        </Link>
      </div>

      {/* Summary Strip */}
      <div className="panel mb-4" style={{ padding: 18 }}>
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div>
            <h1 style={{ fontSize: 20 }}>{attempt.quizTitle}</h1>
            <div className="flex gap-2 mt-2">
              <Badge variant={attempt.passed ? 'success' : 'danger'}>
                {attempt.passed ? 'PASSED' : 'NEEDS REVIEW'}
              </Badge>
              <Badge>{attempt.topic}</Badge>
              <Badge>{attempt.difficulty}</Badge>
            </div>
          </div>
        </div>

        <div className="metric-strip">
          <div className="metric-cell">
            <div className="metric-label">Score</div>
            <div className="metric-value" style={{ color: attempt.passed ? 'var(--success)' : 'var(--danger)' }}>
              {attempt.score}%
            </div>
          </div>
          <div className="metric-cell">
            <div className="metric-label">Correct Answers</div>
            <div className="metric-value">
              {attempt.correctCount}/{attempt.totalQuestions}
            </div>
          </div>
          <div className="metric-cell">
            <div className="metric-label">Time Spent</div>
            <div className="metric-value">
              {mins}m {secs}s
            </div>
          </div>
          <div className="metric-cell">
            <div className="metric-label">Submitted</div>
            <div className="metric-value" style={{ fontSize: 16, paddingTop: 4 }}>
              {new Date(attempt.submittedAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      {/* Answer Review */}
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Answer Review &amp; Explanations</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {attempt.responses.map((resp, idx) => {
          const question = questions.find((q) => q.id === resp.questionId);
          if (!question) return null;

          return (
            <div key={resp.questionId} className="panel" style={{ padding: 18 }}>
              <div className="flex-between" style={{ marginBottom: 8 }}>
                <span className="mono text-muted" style={{ fontSize: 12 }}>
                  QUESTION {String(idx + 1).padStart(2, '0')}
                </span>
                {resp.isCorrect ? (
                  <span className="badge badge-success">
                    <CheckCircle2 size={12} /> Correct
                  </span>
                ) : (
                  <span className="badge badge-danger">
                    <XCircle size={12} /> Incorrect
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 8 }}>{question.questionText}</h3>
              {question.codeSnippet && <CodeBlock code={question.codeSnippet} language="java" />}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
                {question.options.map((opt) => {
                  const isUserPick = opt.id === resp.selectedOptionId;
                  const isCorrectOpt = opt.id === resp.correctOptionId;
                  let border = '1px solid var(--border-subtle)';
                  let bg = 'var(--bg-app)';
                  if (isCorrectOpt) {
                    border = '1px solid var(--success-border)';
                    bg = 'var(--success-bg)';
                  } else if (isUserPick && !resp.isCorrect) {
                    border = '1px solid var(--danger-border)';
                    bg = 'var(--danger-bg)';
                  }

                  return (
                    <div
                      key={opt.id}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-xs)',
                        border,
                        background: bg,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: 13
                      }}
                    >
                      <span>{opt.optionText}</span>
                      <div className="flex gap-2">
                        {isUserPick && <span className="badge">Selected</span>}
                        {isCorrectOpt && <span className="badge badge-success">Correct</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="doc-note" style={{ marginBottom: 0 }}>
                <strong>Explanation: </strong>
                {question.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
