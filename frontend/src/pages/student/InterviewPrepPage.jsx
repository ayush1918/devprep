import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, CheckCircle2, ChevronDown, ChevronRight, Circle, Search } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import CodeBlock from '../../components/common/CodeBlock';
import { EmptyState } from '../../components/common/ErrorState';

export default function InterviewPrepPage() {
  const {
    interviewQuestions,
    isBookmarked,
    getBookmark,
    toggleBookmark,
    toggleRevisionStatus
  } = useAppData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [techFilter, setTechFilter] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedIds, setExpandedIds] = useState(() => new Set([1]));

  const technologies = useMemo(
    () => ['All', ...new Set(interviewQuestions.map((q) => q.technology))],
    [interviewQuestions]
  );

  const topics = useMemo(() => {
    const base = techFilter === 'All'
      ? interviewQuestions
      : interviewQuestions.filter((q) => q.technology === techFilter);
    return ['All', ...new Set(base.map((q) => q.topic))];
  }, [interviewQuestions, techFilter]);

  const filtered = useMemo(() => {
    return interviewQuestions.filter((q) => {
      if (techFilter !== 'All' && q.technology !== techFilter) return false;
      if (topicFilter !== 'All' && q.topic !== topicFilter) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;

      const bm = getBookmark('INTERVIEW_QUESTION', q.id);
      const revStatus = bm?.revisionStatus || 'PENDING';
      if (statusFilter === 'REVISED' && revStatus !== 'REVISED') return false;
      if (statusFilter === 'PENDING' && revStatus !== 'PENDING') return false;

      if (search.trim()) {
        const hay = `${q.question} ${q.answer} ${q.topic} ${q.technology}`.toLowerCase();
        if (!hay.includes(search.toLowerCase())) return false;
      }
      return true;
    });
  }, [interviewQuestions, techFilter, topicFilter, difficultyFilter, statusFilter, search, getBookmark]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interview Question Library</h1>
          <p className="page-subtitle">
            Search technical interview questions, bookmark key topics, and track revision status.
          </p>
        </div>
        <span className="mono text-muted" style={{ fontSize: 12 }}>
          {filtered.length} questions
        </span>
      </div>

      {/* Filters Toolbar */}
      <div className="panel mb-4" style={{ padding: 12 }}>
        <div className="interview-filter-grid">
          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: 32 }}
              placeholder="Search questions or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="form-select"
            value={techFilter}
            onChange={(e) => {
              setTechFilter(e.target.value);
              setTopicFilter('All');
            }}
          >
            {technologies.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Technologies' : t}
              </option>
            ))}
          </select>
          <select className="form-select" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
            {topics.map((tp) => (
              <option key={tp} value={tp}>
                {tp === 'All' ? 'All Topics' : tp}
              </option>
            ))}
          </select>
          <select className="form-select" value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}>
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select className="form-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="REVISED">Revised</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No questions matched" message="Adjust your search query or filters." />
      ) : (
        <div className="list-panel">
          {filtered.map((q) => {
            const expanded = expandedIds.has(q.id);
            const bookmarked = isBookmarked('INTERVIEW_QUESTION', q.id);
            const revStatus = getBookmark('INTERVIEW_QUESTION', q.id)?.revisionStatus || 'PENDING';

            return (
              <div key={q.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <div
                  className="flex-between"
                  style={{ padding: '12px 16px', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(q.id)}
                    style={{
                      flex: '1 1 360px',
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-primary)',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10
                    }}
                  >
                    <span style={{ marginTop: 2, color: 'var(--text-muted)' }}>
                      {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{q.question}</div>
                      <div className="flex gap-2 mt-2" style={{ flexWrap: 'wrap' }}>
                        <Badge>{q.technology}</Badge>
                        <span className="text-muted" style={{ fontSize: 12 }}>{q.topic}</span>
                        <Badge>{q.difficulty}</Badge>
                        <Badge>{revStatus}</Badge>
                      </div>
                    </div>
                  </button>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        const status = toggleRevisionStatus('INTERVIEW_QUESTION', q.id);
                        showToast({
                          title: status === 'REVISED' ? 'Marked revised' : 'Marked pending',
                          message: q.technology,
                          type: 'success'
                        });
                      }}
                    >
                      {revStatus === 'REVISED' ? (
                        <CheckCircle2 size={13} color="var(--success)" />
                      ) : (
                        <Circle size={13} />
                      )}
                      {revStatus === 'REVISED' ? 'Revised' : 'Mark revised'}
                    </button>

                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => {
                        const saved = toggleBookmark('INTERVIEW_QUESTION', q.id);
                        showToast({
                          title: saved ? 'Bookmarked' : 'Removed bookmark',
                          message: q.technology,
                          type: saved ? 'success' : 'info'
                        });
                      }}
                      title={bookmarked ? 'Remove bookmark' : 'Bookmark question'}
                    >
                      {bookmarked ? <BookmarkCheck size={15} color="var(--accent)" /> : <Bookmark size={15} />}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div
                    style={{
                      padding: '14px 16px 16px 42px',
                      background: 'var(--bg-app)',
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                      fontSize: 13.5,
                      lineHeight: 1.7
                    }}
                  >
                    <p>{q.answer}</p>
                    {q.codeExample && (
                      <CodeBlock
                        code={q.codeExample}
                        language={q.technology.includes('SQL') ? 'sql' : q.technology === 'JavaScript' ? 'javascript' : 'java'}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        .interview-filter-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 0.9fr 0.9fr;
          gap: 10px;
        }
        @media (max-width: 1020px) {
          .interview-filter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 560px) {
          .interview-filter-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
