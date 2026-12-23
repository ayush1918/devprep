import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import { EmptyState } from '../../components/common/ErrorState';

export default function BookmarksPage() {
  const {
    bookmarks,
    interviewQuestions,
    lessons,
    modules,
    toggleBookmark,
    toggleRevisionStatus
  } = useAppData();
  const { showToast } = useToast();
  const [filterType, setFilterType] = useState('ALL');

  const filtered = bookmarks.filter((b) => (filterType === 'ALL' ? true : b.itemType === filterType));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookmarks &amp; Revision Queue</h1>
          <p className="page-subtitle">
            Saved interview questions and documentation lessons for focused revision.
          </p>
        </div>

        <div className="tab-bar">
          {[
            { id: 'ALL', label: `All (${bookmarks.length})` },
            { id: 'INTERVIEW_QUESTION', label: 'Interview Q&A' },
            { id: 'LESSON', label: 'Lessons' }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn ${filterType === t.id ? 'active' : ''}`}
              onClick={() => setFilterType(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No bookmarks saved"
          message="Bookmark interview questions or lessons to build your revision list."
          action={
            <Link to="/student/interview-prep" className="btn btn-primary btn-sm">
              Browse Interview Library
            </Link>
          }
        />
      ) : (
        <div className="list-panel">
          {filtered.map((bm) => {
            if (bm.itemType === 'INTERVIEW_QUESTION') {
              const iq = interviewQuestions.find((q) => q.id === bm.itemId);
              if (!iq) return null;
              return (
                <div key={bm.id} className="list-row" style={{ alignItems: 'flex-start', flexWrap: 'wrap', padding: '14px 16px' }}>
                  <div style={{ flex: '1 1 380px' }}>
                    <div className="flex gap-2" style={{ marginBottom: 6, flexWrap: 'wrap' }}>
                      <Badge variant="accent">Interview Q&amp;A</Badge>
                      <Badge>{iq.technology}</Badge>
                      <Badge>{iq.difficulty}</Badge>
                      <Badge>{bm.revisionStatus}</Badge>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{iq.question}</div>
                    <p className="text-muted text-sm mt-2">{iq.answer}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleRevisionStatus('INTERVIEW_QUESTION', iq.id)}
                    >
                      {bm.revisionStatus === 'REVISED' ? (
                        <CheckCircle2 size={13} color="var(--success)" />
                      ) : (
                        <Circle size={13} />
                      )}
                      {bm.revisionStatus === 'REVISED' ? 'Revised' : 'Mark revised'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => {
                        toggleBookmark('INTERVIEW_QUESTION', iq.id);
                        showToast({ title: 'Bookmark removed', type: 'info' });
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              );
            }

            const lesson = lessons.find((l) => l.id === bm.itemId);
            if (!lesson) return null;
            const mod = modules.find((m) => m.id === lesson.moduleId);
            return (
              <div key={bm.id} className="list-row" style={{ flexWrap: 'wrap', padding: '14px 16px' }}>
                <div style={{ flex: '1 1 380px' }}>
                  <div className="flex gap-2" style={{ marginBottom: 6 }}>
                    <Badge variant="blue">Lesson</Badge>
                    {mod && <Badge>{mod.title}</Badge>}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{lesson.title}</div>
                  <p className="text-muted text-sm mt-2">{lesson.content.slice(0, 140)}...</p>
                </div>
                <div className="flex gap-2">
                  {mod && (
                    <Link to={`/student/courses/${mod.courseId}/lessons/${lesson.id}`} className="btn btn-primary btn-sm">
                      Open Lesson
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      toggleBookmark('LESSON', lesson.id);
                      showToast({ title: 'Bookmark removed', type: 'info' });
                    }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
