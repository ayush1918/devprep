import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';

export default function CourseManagementPage() {
  const { courses, modules, saveCourse, deleteCourse } = useAppData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    title: '',
    category: '',
    trackPhase: 'Phase 1: Java Foundations',
    difficulty: 'Beginner',
    estimatedHours: 10,
    isPublished: true,
    shortDescription: '',
    description: ''
  });

  const filtered = useMemo(() => {
    return courses.filter((c) =>
      `${c.title} ${c.trackPhase} ${c.difficulty}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [courses, search]);

  const openCreate = () => {
    setForm({
      id: null,
      title: '',
      category: '',
      trackPhase: 'Phase 1: Java Foundations',
      difficulty: 'Beginner',
      estimatedHours: 10,
      isPublished: true,
      shortDescription: '',
      description: ''
    });
    setModalOpen(true);
  };

  const openEdit = (course) => {
    setForm({ ...course });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveCourse({
      ...form,
      category: form.category || form.title,
      estimatedHours: Number(form.estimatedHours)
    });
    showToast({
      title: form.id ? 'Course updated' : 'Course created',
      message: form.title,
      type: 'success'
    });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Course Management</h1>
          <p className="page-subtitle">Create, edit, and publish Java Full Stack tracks.</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
          <Plus size={14} /> New Course
        </button>
      </div>

      <div className="panel mb-4" style={{ padding: 12 }}>
        <div style={{ position: 'relative', maxWidth: 380 }}>
          <Search size={15} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: 32 }}
            placeholder="Filter courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Phase</th>
              <th>Difficulty</th>
              <th>Modules</th>
              <th>Hours</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const modCount = modules.filter((m) => m.courseId === c.id).length;
              return (
                <tr key={c.id}>
                  <td className="mono">{String(c.roadmapOrder).padStart(2, '0')}</td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{c.title}</td>
                  <td>{c.trackPhase}</td>
                  <td><Badge>{c.difficulty}</Badge></td>
                  <td className="mono">{modCount}</td>
                  <td className="mono">{c.estimatedHours}h</td>
                  <td>
                    <Badge variant={c.isPublished ? 'success' : 'neutral'}>
                      {c.isPublished ? 'Published' : 'Draft'}
                    </Badge>
                  </td>
                  <td>
                    <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(c)}>
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          deleteCourse(c.id);
                          showToast({ title: 'Course deleted', message: c.title, type: 'info' });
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

      <Modal isOpen={modalOpen} title={form.id ? 'Edit Course' : 'Create Course'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Course Title</label>
              <input
                type="text"
                required
                className="form-control"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <input
                type="text"
                required
                className="form-control"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-3" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Roadmap Phase</label>
              <select
                className="form-select"
                value={form.trackPhase}
                onChange={(e) => setForm({ ...form, trackPhase: e.target.value })}
              >
                <option>Phase 1: Java Foundations</option>
                <option>Phase 2: Persistence &amp; Databases</option>
                <option>Phase 3: Spring Ecosystem</option>
                <option>Phase 4: Distributed Systems</option>
                <option>Phase 5: Modern Frontend</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Difficulty</label>
              <select
                className="form-select"
                value={form.difficulty}
                onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Est. Hours</label>
              <input
                type="number"
                min={1}
                className="form-control"
                value={form.estimatedHours}
                onChange={(e) => setForm({ ...form, estimatedHours: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Short Description</label>
            <input
              type="text"
              required
              className="form-control"
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Full Syllabus Description</label>
            <textarea
              className="form-textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <label className="flex mb-4" style={{ alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
            />
            Publish course
          </label>

          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Course</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
