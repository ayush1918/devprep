import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';

export default function ModuleManagementPage() {
  const { courses, modules, lessons, saveModule, deleteModule } = useAppData();
  const { showToast } = useToast();

  const [courseFilter, setCourseFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    id: null,
    courseId: courses[0]?.id || 1,
    title: '',
    description: '',
    orderIndex: 1
  });

  const filteredModules = useMemo(() => {
    return modules.filter((m) => (courseFilter === 'All' ? true : m.courseId === Number(courseFilter)));
  }, [modules, courseFilter]);

  const openCreate = () => {
    setForm({
      id: null,
      courseId: courseFilter === 'All' ? courses[0]?.id || 1 : Number(courseFilter),
      title: '',
      description: '',
      orderIndex: filteredModules.length + 1
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    saveModule({
      ...form,
      courseId: Number(form.courseId),
      orderIndex: Number(form.orderIndex)
    });
    showToast({ title: form.id ? 'Module updated' : 'Module created', message: form.title, type: 'success' });
    setModalOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Module Management</h1>
          <p className="page-subtitle">Organize curriculum modules inside each course.</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
          <Plus size={14} /> Add Module
        </button>
      </div>

      <div className="panel mb-4" style={{ padding: 12 }}>
        <select className="form-select" style={{ maxWidth: 340 }} value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
          <option value="All">All Courses ({modules.length} modules)</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Course</th>
              <th>Module Title</th>
              <th>Lessons</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredModules.map((m) => {
              const course = courses.find((c) => c.id === m.courseId);
              const lessonCount = lessons.filter((l) => l.moduleId === m.id).length;
              return (
                <tr key={m.id}>
                  <td className="mono">#{m.orderIndex}</td>
                  <td>{course?.title || 'Unknown'}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.title}</div>
                    <div className="text-muted" style={{ fontSize: 12 }}>{m.description}</div>
                  </td>
                  <td className="mono">{lessonCount}</td>
                  <td>
                    <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setForm({ ...m });
                          setModalOpen(true);
                        }}
                      >
                        <Edit2 size={12} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          deleteModule(m.id);
                          showToast({ title: 'Module deleted', message: m.title, type: 'info' });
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

      <Modal isOpen={modalOpen} title={form.id ? 'Edit Module' : 'Create Module'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Parent Course</label>
            <select className="form-select" value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            <div className="form-group">
              <label className="form-label">Module Title</label>
              <input
                type="text"
                required
                className="form-control"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Order Index</label>
              <input
                type="number"
                min={1}
                className="form-control"
                value={form.orderIndex}
                onChange={(e) => setForm({ ...form, orderIndex: e.target.value })}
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
          <div className="flex" style={{ justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Save Module</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
