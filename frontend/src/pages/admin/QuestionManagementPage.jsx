import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

export default function QuestionManagementPage() {
  const {
    courses,
    quizzes,
    questions,
    interviewQuestions,
    saveQuestion,
    deleteQuestion,
    saveInterviewQuestion,
    deleteInterviewQuestion
  } = useAppData();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('MCQ');
  const [quizFilter, setQuizFilter] = useState('All');
  const [search, setSearch] = useState('');

  // MCQ Modal State
  const [mcqModalOpen, setMcqModalOpen] = useState(false);
  const [mcqForm, setMcqForm] = useState({
    id: null,
    quizId: quizzes[0]?.id || 1,
    questionText: '',
    codeSnippet: '',
    explanation: '',
    correctIdx: 0,
    options: ['', '', '', '']
  });

  // Interview Question Modal State
  const [iqModalOpen, setIqModalOpen] = useState(false);
  const [iqForm, setIqForm] = useState({
    id: null,
    technology: 'Core Java',
    topic: '',
    difficulty: 'Medium',
    question: '',
    answer: '',
    codeExample: ''
  });

  const filteredMcqs = useMemo(() => {
    return questions
      .filter((q) => (quizFilter === 'All' ? true : q.quizId === Number(quizFilter)))
      .filter((q) => q.questionText.toLowerCase().includes(search.toLowerCase()));
  }, [questions, quizFilter, search]);

  const filteredIqs = useMemo(() => {
    return interviewQuestions.filter((iq) =>
      `${iq.question} ${iq.technology} ${iq.topic}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [interviewQuestions, search]);

  const openCreateMcq = () => {
    setMcqForm({
      id: null,
      quizId: quizFilter === 'All' ? quizzes[0]?.id || 1 : Number(quizFilter),
      questionText: '',
      codeSnippet: '',
      explanation: '',
      correctIdx: 0,
      options: ['', '', '', '']
    });
    setMcqModalOpen(true);
  };

  const openEditMcq = (q) => {
    const correctIdx = Math.max(0, q.options.findIndex((o) => o.isCorrect));
    setMcqForm({
      id: q.id,
      quizId: q.quizId,
      questionText: q.questionText,
      codeSnippet: q.codeSnippet || '',
      explanation: q.explanation || '',
      correctIdx,
      options: q.options.map((o) => o.optionText),
      rawOptions: q.options
    });
    setMcqModalOpen(true);
  };

  const handleSaveMcq = (e) => {
    e.preventDefault();
    const formattedOptions = mcqForm.options.map((text, idx) => ({
      id: mcqForm.rawOptions?.[idx]?.id,
      optionText: text,
      isCorrect: idx === Number(mcqForm.correctIdx)
    }));

    saveQuestion({
      id: mcqForm.id,
      quizId: Number(mcqForm.quizId),
      questionText: mcqForm.questionText,
      codeSnippet: mcqForm.codeSnippet || null,
      explanation: mcqForm.explanation,
      options: formattedOptions
    });
    showToast({ title: mcqForm.id ? 'MCQ updated' : 'MCQ added', type: 'success' });
    setMcqModalOpen(false);
  };

  const openCreateIq = () => {
    setIqForm({
      id: null,
      technology: 'Core Java',
      topic: '',
      difficulty: 'Medium',
      question: '',
      answer: '',
      codeExample: ''
    });
    setIqModalOpen(true);
  };

  const handleSaveIq = (e) => {
    e.preventDefault();
    saveInterviewQuestion({
      ...iqForm,
      codeExample: iqForm.codeExample || null
    });
    showToast({
      title: iqForm.id ? 'Interview Q&A updated' : 'Interview Q&A added',
      message: iqForm.technology,
      type: 'success'
    });
    setIqModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Question Bank</h1>
          <p className="page-subtitle">Manage quiz MCQs and curated interview preparation questions.</p>
        </div>

        <div className="tab-bar">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'MCQ' ? 'active' : ''}`}
            onClick={() => setActiveTab('MCQ')}
          >
            Quiz MCQs ({questions.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'INTERVIEW' ? 'active' : ''}`}
            onClick={() => setActiveTab('INTERVIEW')}
          >
            Interview Q&amp;A ({interviewQuestions.length})
          </button>
        </div>
      </div>

      {activeTab === 'MCQ' ? (
        <>
          <div className="panel mb-4 flex-between" style={{ padding: 12, flexWrap: 'wrap', gap: 10 }}>
            <div className="flex gap-2" style={{ flexWrap: 'wrap', flex: 1 }}>
              <div style={{ position: 'relative', minWidth: 220 }}>
                <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: 32 }}
                  placeholder="Search MCQs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select className="form-select" style={{ maxWidth: 320 }} value={quizFilter} onChange={(e) => setQuizFilter(e.target.value)}>
                <option value="All">All Quizzes ({questions.length})</option>
                {quizzes.map((qz) => (
                  <option key={qz.id} value={qz.id}>{qz.title}</option>
                ))}
              </select>
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreateMcq}>
              <Plus size={14} /> Add MCQ
            </button>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Quiz</th>
                  <th>Correct Option</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMcqs.map((q) => {
                  const quiz = quizzes.find((qz) => qz.id === q.quizId);
                  const correct = q.options.find((o) => o.isCorrect);
                  return (
                    <tr key={q.id}>
                      <td style={{ maxWidth: 420, color: 'var(--text-primary)', fontWeight: 500 }}>
                        {q.questionText}
                      </td>
                      <td>{quiz?.title || 'Unknown'}</td>
                      <td>
                        <Badge variant="success">{correct?.optionText || 'Unset'}</Badge>
                      </td>
                      <td>
                        <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEditMcq(q)}>
                            <Edit2 size={12} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              deleteQuestion(q.id);
                              showToast({ title: 'MCQ deleted', type: 'info' });
                            }}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="panel mb-4 flex-between" style={{ padding: 12, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ position: 'relative', minWidth: 260 }}>
              <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: 32 }}
                placeholder="Search interview questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreateIq}>
              <Plus size={14} /> Add Interview Q&amp;A
            </button>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Technology</th>
                  <th>Topic</th>
                  <th>Difficulty</th>
                  <th>Question</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredIqs.map((iq) => (
                  <tr key={iq.id}>
                    <td><Badge>{iq.technology}</Badge></td>
                    <td>{iq.topic}</td>
                    <td><Badge>{iq.difficulty}</Badge></td>
                    <td style={{ maxWidth: 420, color: 'var(--text-primary)', fontWeight: 500 }}>{iq.question}</td>
                    <td>
                      <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setIqForm({ ...iq, codeExample: iq.codeExample || '' });
                            setIqModalOpen(true);
                          }}
                        >
                          <Edit2 size={12} /> Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            deleteInterviewQuestion(iq.id);
                            showToast({ title: 'Interview question deleted', type: 'info' });
                          }}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* MCQ Modal */}
      <Modal isOpen={mcqModalOpen} title={mcqForm.id ? 'Edit MCQ Question' : 'Add MCQ Question'} onClose={() => setMcqModalOpen(false)} maxWidth={660}>
        <form onSubmit={handleSaveMcq}>
          <div className="form-group">
            <label className="form-label">Target Quiz</label>
            <select className="form-select" value={mcqForm.quizId} onChange={(e) => setMcqForm({ ...mcqForm, quizId: e.target.value })}>
              {quizzes.map((qz) => (
                <option key={qz.id} value={qz.id}>{qz.title}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Question Text</label>
            <textarea
              required
              className="form-textarea"
              style={{ minHeight: 70 }}
              value={mcqForm.questionText}
              onChange={(e) => setMcqForm({ ...mcqForm, questionText: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Optional Code Snippet</label>
            <input
              type="text"
              className="form-control"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
              value={mcqForm.codeSnippet}
              onChange={(e) => setMcqForm({ ...mcqForm, codeSnippet: e.target.value })}
            />
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            {mcqForm.options.map((optVal, idx) => (
              <div key={idx} className="form-group">
                <label className="form-label flex-between">
                  <span>Option {String.fromCharCode(65 + idx)}</span>
                  <label style={{ fontSize: 11.5, color: 'var(--success)', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="correctOpt"
                      checked={Number(mcqForm.correctIdx) === idx}
                      onChange={() => setMcqForm({ ...mcqForm, correctIdx: idx })}
                    />{' '}
                    Correct
                  </label>
                </label>
                <input
                  type="text"
                  required
                  className="form-control"
                  value={optVal}
                  onChange={(e) => {
                    const next = [...mcqForm.options];
                    next[idx] = e.target.value;
                    setMcqForm({ ...mcqForm, options: next });
                  }}
                />
              </div>
            ))}
          </div>
          <div className="form-group">
            <label className="form-label">Answer Explanation (Shown after submission)</label>
            <textarea
              required
              className="form-textarea"
              style={{ minHeight: 70 }}
              value={mcqForm.explanation}
              onChange={(e) => setMcqForm({ ...mcqForm, explanation: e.target.value })}
            />
          </div>
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMcqModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save MCQ</button>
          </div>
        </form>
      </Modal>

      {/* Interview Q&A Modal */}
      <Modal isOpen={iqModalOpen} title={iqForm.id ? 'Edit Interview Q&A' : 'Add Interview Q&A'} onClose={() => setIqModalOpen(false)} maxWidth={660}>
        <form onSubmit={handleSaveIq}>
          <div className="grid grid-3" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Technology</label>
              <select className="form-select" value={iqForm.technology} onChange={(e) => setIqForm({ ...iqForm, technology: e.target.value })}>
                {courses.map((c) => (
                  <option key={c.id} value={c.category}>{c.category}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Topic</label>
              <input
                type="text"
                required
                className="form-control"
                value={iqForm.topic}
                onChange={(e) => setIqForm({ ...iqForm, topic: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-select" value={iqForm.difficulty} onChange={(e) => setIqForm({ ...iqForm, difficulty: e.target.value })}>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Interview Question</label>
            <textarea
              required
              className="form-textarea"
              style={{ minHeight: 70 }}
              value={iqForm.question}
              onChange={(e) => setIqForm({ ...iqForm, question: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Detailed Answer</label>
            <textarea
              required
              className="form-textarea"
              value={iqForm.answer}
              onChange={(e) => setIqForm({ ...iqForm, answer: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Optional Code Example</label>
            <textarea
              className="form-textarea"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, minHeight: 70 }}
              value={iqForm.codeExample}
              onChange={(e) => setIqForm({ ...iqForm, codeExample: e.target.value })}
            />
          </div>
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIqModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Q&amp;A</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
