import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Flag, Send } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { sanitizeQuizForAttempt } from '../../services/mockService';
import Badge from '../../components/common/Badge';
import CodeBlock from '../../components/common/CodeBlock';
import Modal from '../../components/common/Modal';
import { EmptyState } from '../../components/common/ErrorState';

export default function QuizInterfacePage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { quizzes, questions, submitQuiz } = useAppData();
  const { showToast, addNotification } = useToast();

  // Anti-spoiler sanitized quiz payload (excludes correct flags & explanations)
  const safeQuiz = useMemo(() => {
    const found = quizzes.find((q) => q.id === Number(quizId));
    return sanitizeQuizForAttempt(found, questions);
  }, [quizId, quizzes, questions]);

  const totalSeconds = (safeQuiz?.timeLimitMinutes || 10) * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [flaggedIds, setFlaggedIds] = useState(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleFinalSubmit = useCallback(
    (autoSubmitted = false) => {
      if (!safeQuiz) return;
      const spent = Math.max(1, totalSeconds - secondsLeft);
      const attempt = submitQuiz(safeQuiz.id, selectedAnswers, spent);
      showToast({
        title: autoSubmitted ? 'Time Expired — Submitted' : 'Assessment Submitted',
        message: `Score: ${attempt.score}% (${attempt.correctCount}/${attempt.totalQuestions})`,
        type: attempt.passed ? 'success' : 'info'
      });
      addNotification(
        `Quiz Completed: ${safeQuiz.topic}`,
        `Scored ${attempt.score}% on ${safeQuiz.title}.`
      );
      navigate(`/student/quizzes/results/${attempt.id}`, { replace: true });
    },
    [safeQuiz, totalSeconds, secondsLeft, submitQuiz, selectedAnswers, showToast, addNotification, navigate]
  );

  useEffect(() => {
    if (!safeQuiz || safeQuiz.questions.length === 0) return undefined;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [safeQuiz]);

  useEffect(() => {
    if (secondsLeft === 0 && safeQuiz && safeQuiz.questions.length > 0) {
      handleFinalSubmit(true);
    }
  }, [secondsLeft, safeQuiz, handleFinalSubmit]);

  if (!safeQuiz || safeQuiz.questions.length === 0) {
    return (
      <EmptyState
        title="Assessment unavailable"
        message="This quiz was not found or has no questions yet."
        action={<Link to="/student/quizzes" className="btn btn-primary btn-sm">Back to Quizzes</Link>}
      />
    );
  }

  const currentQuestion = safeQuiz.questions[currentIdx];
  const answeredCount = Object.keys(selectedAnswers).length;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const lowTime = secondsLeft < 60;

  const toggleFlag = (qid) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else next.add(qid);
      return next;
    });
  };

  return (
    <div>
      {/* Focused Exam Header Bar */}
      <div
        className="panel mb-4 flex-between"
        style={{ padding: '12px 16px', flexWrap: 'wrap', gap: 12 }}
      >
        <div className="flex" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: 16 }}>{safeQuiz.title}</h1>
          <Badge>{safeQuiz.difficulty}</Badge>
          <span className="mono text-muted" style={{ fontSize: 12 }}>
            Question {currentIdx + 1} / {safeQuiz.questions.length}
          </span>
        </div>

        <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
          <div
            className="flex mono"
            style={{
              alignItems: 'center',
              gap: 6,
              padding: '5px 10px',
              borderRadius: 'var(--radius-sm)',
              background: lowTime ? 'var(--danger-bg)' : 'var(--bg-elevated)',
              border: `1px solid ${lowTime ? 'var(--danger-border)' : 'var(--border-medium)'}`,
              fontWeight: 600,
              fontSize: 13,
              color: lowTime ? 'var(--danger)' : 'var(--text-primary)'
            }}
          >
            <Clock size={14} />
            {mins}:{secs}
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setConfirmOpen(true)}>
            <Send size={13} /> Submit Assessment
          </button>
        </div>
      </div>

      {/* Exam Body + Navigation Panel */}
      <div className="exam-grid">
        <div className="panel" style={{ padding: 24 }}>
          <div className="flex-between mb-4" style={{ paddingBottom: 12, borderBottom: '1px solid var(--border-subtle)' }}>
            <span className="mono text-muted" style={{ fontSize: 12 }}>
              QUESTION {String(currentIdx + 1).padStart(2, '0')} OF {String(safeQuiz.questions.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => toggleFlag(currentQuestion.id)}
              style={{
                borderColor: flaggedIds.has(currentQuestion.id) ? 'var(--warning-border)' : 'var(--border-medium)',
                color: flaggedIds.has(currentQuestion.id) ? 'var(--warning)' : 'var(--text-secondary)'
              }}
            >
              <Flag size={13} />
              {flaggedIds.has(currentQuestion.id) ? 'Marked for Review' : 'Mark for Review'}
            </button>
          </div>

          <h2 style={{ fontSize: 17, lineHeight: 1.55, fontWeight: 500 }}>
            {currentQuestion.questionText}
          </h2>
          {currentQuestion.codeSnippet && <CodeBlock code={currentQuestion.codeSnippet} language="java" />}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 18 }}>
            {currentQuestion.options.map((opt, idx) => {
              const selected = selectedAnswers[currentQuestion.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers((prev) => ({
                      ...prev,
                      [currentQuestion.id]: opt.id
                    }))
                  }
                  style={{
                    textAlign: 'left',
                    padding: '11px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: selected ? 'var(--bg-elevated)' : 'var(--bg-app)',
                    border: selected ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12
                  }}
                >
                  <span
                    className="flex-center mono"
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 'var(--radius-xs)',
                      fontSize: 12,
                      fontWeight: 600,
                      background: selected ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: selected ? '#fff' : 'var(--text-secondary)',
                      border: selected ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                      flexShrink: 0
                    }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span style={{ fontSize: 13.5 }}>{opt.optionText}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-between" style={{ marginTop: 22, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
            >
              <ArrowLeft size={13} /> Previous
            </button>

            {currentIdx < safeQuiz.questions.length - 1 ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setCurrentIdx((i) => i + 1)}
              >
                Next <ArrowRight size={13} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setConfirmOpen(true)}>
                Submit Assessment
              </button>
            )}
          </div>
        </div>

        {/* Question Navigation Panel */}
        <aside className="panel" style={{ padding: 16 }}>
          <div className="flex-between" style={{ marginBottom: 10 }}>
            <h3 style={{ fontSize: 14 }}>Question Panel</h3>
            <span className="mono text-muted" style={{ fontSize: 12 }}>
              {answeredCount}/{safeQuiz.questions.length}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {safeQuiz.questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = Boolean(selectedAnswers[q.id]);
              const isFlagged = flaggedIds.has(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className="mono"
                  style={{
                    height: 34,
                    borderRadius: 'var(--radius-xs)',
                    fontWeight: 600,
                    fontSize: 12,
                    cursor: 'pointer',
                    border: isCurrent
                      ? '1px solid var(--text-primary)'
                      : isFlagged
                      ? '1px solid var(--warning)'
                      : '1px solid var(--border-subtle)',
                    background: isAnswered ? 'var(--success-bg)' : 'var(--bg-app)',
                    color: isAnswered ? 'var(--success)' : 'var(--text-secondary)'
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-muted" style={{ fontSize: 11.5, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span>• Green: Answered</span>
            <span>• Amber border: Marked for review</span>
            <span>• Passing score: {safeQuiz.passingScore}%</span>
          </div>
        </aside>
      </div>

      <Modal isOpen={confirmOpen} title="Submit Assessment" onClose={() => setConfirmOpen(false)} maxWidth={420}>
        <p className="text-sm text-muted" style={{ marginBottom: 16 }}>
          Answered <strong>{answeredCount}</strong> of <strong>{safeQuiz.questions.length}</strong> questions. Answers and explanations will be revealed immediately after submission.
        </p>
        <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmOpen(false)}>
            Continue Exam
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => handleFinalSubmit(false)}>
            Confirm Submit
          </button>
        </div>
      </Modal>

      <style>{`
        .exam-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 240px;
          gap: 16px;
          align-items: start;
        }
        @media (max-width: 860px) {
          .exam-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
