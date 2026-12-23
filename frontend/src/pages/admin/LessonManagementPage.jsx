import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';

export default function LessonManagementPage() {
  const { courses, modules, lessons, saveLesson, deleteLesson } = useAppData();
  const { showToast } = useToast();

  const [moduleFilter, setModuleFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    moduleId: modules[0]?.id || 101,
    title: '',
    durationMinutes: 15,
    orderIndex: 1,
    content: '',
    codeExample: '',
    outputExample: '',
    takeawaysText: ''
  });

  const filteredLessons = useMemo(() => {
    return lessons.filter((l) => (moduleFilter === 'All' ? true : l.moduleId === Number(moduleFilter)));
  }, [lessons, moduleFilter]);

  const openCreate = () => {
    setForm({
      id: null,
      moduleId: moduleFilter === 'All' ? modules[0]?.id || 101 : Number(moduleFilter),
      title: '',
      durationMinutes: 15,
      orderIndex: 1,
      content: '',
      codeExample: '',
      outputExample: '',
      takeawaysText: ''
    });
    setModalOpen(true);
  };

  const openEdit = (lesson) => {
    setForm({
      ...lesson,
      outputExample: lesson.outputExample || '',
      takeawaysText: (lesson.keyTakeaways || []).join('\n')
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const keyTakeaways = form.takeawaysText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    saveLesson({
      id: form.id,
      moduleId: Number(form.moduleId),
      title: form.title,
      durationMinutes: Number(form.durationMinutes),
      orderIndex: Number(form.orderIndex),
      content: form.content,
      codeExample: form.codeExample,
      outputExample: form.outputExample || undefined,
      keyTakeaways
    });
    showToast({ title: form.id ? 'Lesson updated' : 'Lesson created', message: form.title, type: 'success' });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Lesson Management</h1>
          <p className="page-subtitle">Author technical explanations, Java examples, outputs, and notes.</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
          <Plus size={14} /> Add Lesson
        </button>
      </div>

      <div className="panel mb-4" style={{ padding: 12 }}>
        <select className="form-select" style={{ maxWidth: 400 }} value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)}>
          <option value="All">All Modules ({lessons.length} lessons)</option>
          {modules.map((m) => {
            const c = courses.find((cr) => cr.id === m.courseId);
            return (
              <option key={m.id} value={m.id}>
                {c?.title} — {m.title}
              </option>
            );
          })}
        </select>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Lesson Title</th>
              <th>Course / Module</th>
              <th>Duration</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLessons.map((l) => {
              const mod = modules.find((m) => m.id === l.moduleId);
              const course = courses.find((c) => c.id === mod?.courseId);
              return (
                <tr key={l.id}>
                  <td className="mono">#{l.orderIndex}</td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{l.title}</td>
                  <td>{course?.title} · {mod?.title}</td>
                  <td className="mono">{l.durationMinutes}m</td>
                  <td>
                    <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(l)}>
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          deleteLesson(l.id);
                          showToast({ title: 'Lesson deleted', message: l.title, type: 'info' });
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

      <Modal isOpen={modalOpen} title={form.id ? 'Edit Lesson' : 'Create Lesson'} onClose={() => setModalOpen(false)} maxWidth={660}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Target Module</label>
            <select className="form-select" value={form.moduleId} onChange={(e) => setForm({ ...form, moduleId: e.target.value })}>
              {modules.map((m) => {
                const c = courses.find((cr) => cr.id === m.courseId);
                return (
                  <option key={m.id} value={m.id}>{c?.title} — {m.title}</option>
                );
              })}
            </select>
          </div>
          <div className="grid grid-3" style={{ gap: 10 }}>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Lesson Title</label>
              <input
                type="text"
                required
                className="form-control"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Minutes</label>
              <input
                type="number"
                min={1}
                className="form-control"
                value={form.durationMinutes}
                onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Explanation Content</label>
            <textarea
              required
              className="form-textarea"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Code Example (optional)</label>
            <textarea
              className="form-textarea"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
              value={form.codeExample}
              onChange={(e) => setForm({ ...form, codeExample: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Expected Output (optional)</label>
            <input
              type="text"
              className="form-control"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
              value={form.outputExample}
              onChange={(e) => setForm({ ...form, outputExample: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Important Notes (one per line)</label>
            <textarea
              className="form-textarea"
              style={{ minHeight: 70 }}
              value={form.takeawaysText}
              onChange={(e) => setForm({ ...form, takeawaysText: e.target.value })}
            />
          </div>
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Lesson</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
