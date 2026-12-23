import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

export default function QuizManagementPage() {
  const { courses, quizzes, questions, saveQuiz, deleteQuiz } = useAppData();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    courseId: courses[0]?.id || 1,
    title: '',
    topic: 'Core Java',
    difficulty: 'Easy',
    timeLimitMinutes: 10,
    passingScore: 70,
    isActive: true,
    description: ''
  });

  const openCreate = () => {
    setForm({
      id: null,
      courseId: courses[0]?.id || 1,
      title: '',
      topic: courses[0]?.category || 'Core Java',
      difficulty: 'Easy',
      timeLimitMinutes: 10,
      passingScore: 70,
      isActive: true,
      description: ''
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    saveQuiz({
      ...form,
      courseId: Number(form.courseId),
      timeLimitMinutes: Number(form.timeLimitMinutes),
      passingScore: Number(form.passingScore)
    });
    showToast({ title: form.id ? 'Quiz updated' : 'Quiz created', message: form.title, type: 'success' });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Quiz Management</h1>
          <p className="page-subtitle">Configure timed assessments, passing scores, and answer security.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/questions" className="btn btn-secondary btn-sm">Question Bank</Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
            <Plus size={14} /> Create Quiz
          </button>
        </div>
      </div>

      {/* Compact Assessment Policy Strip */}
      <div className="metric-strip mb-4">
        <div className="metric-cell">
          <div className="metric-label">Total Quizzes</div>
          <div className="metric-value">{quizzes.length}</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Active Assessments</div>
          <div className="metric-value">{quizzes.filter((q) => q.isActive).length}</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Total MCQs</div>
          <div className="metric-value">{questions.length}</div>
        </div>
        <div className="metric-cell">
          <div className="metric-label">Answer Visibility</div>
          <div className="metric-value" style={{ fontSize: 14, paddingTop: 6 }}>
            Show after submit
          </div>
        </div>
      </div>

      <div className="table-wrapper" style={{ marginTop: 18 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Quiz Title</th>
              <th>Topic</th>
              <th>Difficulty</th>
              <th>Questions</th>
              <th>Time Limit</th>
              <th>Pass %</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {quizzes.map((q) => {
              const qCount = questions.filter((qn) => qn.quizId === q.id).length;
              return (
                <tr key={q.id}>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{q.title}</td>
                  <td>{q.topic}</td>
                  <td><Badge>{q.difficulty}</Badge></td>
                  <td className="mono">{qCount}</td>
                  <td className="mono">{q.timeLimitMinutes}m</td>
                  <td className="mono">{q.passingScore}%</td>
                  <td>
                    <Badge variant={q.isActive ? 'success' : 'neutral'}>
                      {q.isActive ? 'Active' : 'Disabled'}
                    </Badge>
                  </td>
                  <td>
                    <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setForm({ ...q });
                          setModalOpen(true);
                        }}
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          deleteQuiz(q.id);
                          showToast({ title: 'Quiz deleted', message: q.title, type: 'info' });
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

      <Modal isOpen={modalOpen} title={form.id ? 'Edit Quiz' : 'Create Quiz'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Linked Course</label>
            <select
              className="form-select"
              value={form.courseId}
              onChange={(e) => {
                const c = courses.find((cr) => cr.id === Number(e.target.value));
                setForm({ ...form, courseId: e.target.value, topic: c?.category || form.topic });
              }}
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Quiz Title</label>
            <input
              type="text"
              required
              className="form-control"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="grid grid-3" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select className="form-select" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })}>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Time (mins)</label>
              <input
                type="number"
                min={1}
                className="form-control"
                value={form.timeLimitMinutes}
                onChange={(e) => setForm({ ...form, timeLimitMinutes: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Pass %</label>
              <input
                type="number"
                min={1}
                max={100}
                className="form-control"
                value={form.passingScore}
                onChange={(e) => setForm({ ...form, passingScore: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <label className="flex mb-4" style={{ alignItems: 'center', gap: 8, fontSize: 13 }}>
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            />
            Active for students
          </label>
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Quiz</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
