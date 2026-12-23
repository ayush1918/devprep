import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, ChevronRight, Circle, Play } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/common/Badge';
import { EmptyState } from '../../components/common/ErrorState';

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const cid = Number(courseId);
  const {
    courses,
    modules,
    lessons,
    quizzes,
    completedLessonIds,
    isEnrolled,
    enrollInCourse,
    getCourseProgress
  } = useAppData();
  const { showToast } = useToast();

  const course = courses.find((c) => c.id === cid);
  const courseModules = modules
    .filter((m) => m.courseId === cid)
    .sort((a, b) => a.orderIndex - b.orderIndex);
  const courseQuizzes = quizzes.filter((q) => q.courseId === cid);
  const [openModuleIds, setOpenModuleIds] = useState(() => new Set(courseModules.map((m) => m.id)));

  if (!course) {
    return (
      <EmptyState
        title="Course not found"
        message="This course may have been removed."
        action={<Link to="/student/learning" className="btn btn-primary btn-sm">Back to Roadmap</Link>}
      />
    );
  }

  const prog = getCourseProgress(cid);
  const enrolled = isEnrolled(cid);

  const toggleModule = (modId) => {
    setOpenModuleIds((prev) => {
      const next = new Set(prev);
      if (next.has(modId)) next.delete(modId);
      else next.add(modId);
      return next;
    });
  };

  const firstLesson = courseModules.flatMap((m) =>
    lessons.filter((l) => l.moduleId === m.id).sort((a, b) => a.orderIndex - b.orderIndex)
  )[0];

  return (
    <div>
      <div className="mb-4">
        <Link to="/student/learning" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> Roadmap
        </Link>
      </div>

      {/* Course Header */}
      <div className="panel mb-4" style={{ padding: 20 }}>
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: 18 }}>
          <div style={{ flex: '1 1 360px' }}>
            <div className="flex gap-2" style={{ marginBottom: 8 }}>
              <span className="badge badge-accent">{course.trackPhase}</span>
              <Badge>{course.difficulty}</Badge>
              <span className="mono text-muted" style={{ fontSize: 12 }}>
                {courseModules.length} modules · {prog.total} lessons · {course.estimatedHours}h
              </span>
            </div>
            <h1 style={{ fontSize: 22 }}>{course.title}</h1>
            <p className="text-muted text-sm mt-2" style={{ maxWidth: 680 }}>
              {course.description}
            </p>
          </div>

          <div style={{ minWidth: 220 }}>
            <div className="flex-between mono text-sm" style={{ marginBottom: 6 }}>
              <span className="text-muted">Progress</span>
              <span>{prog.percent}%</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 12 }}>
              <div className="progress-fill" style={{ width: `${prog.percent}%` }} />
            </div>

            {!enrolled ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  enrollInCourse(cid);
                  showToast({ title: 'Enrolled', message: `Started ${course.title}`, type: 'success' });
                }}
              >
                Enroll in Course
              </button>
            ) : (
              firstLesson && (
                <Link to={`/student/courses/${cid}/lessons/${firstLesson.id}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  <Play size={14} /> {prog.completed > 0 ? 'Continue Learning' : 'Start First Lesson'}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Syllabus & Quizzes */}
      <div className="grid grid-3" style={{ alignItems: 'start' }}>
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ fontSize: 15 }}>Syllabus Modules</h2>
          {courseModules.map((mod, idx) => {
            const modLessons = lessons
              .filter((l) => l.moduleId === mod.id)
              .sort((a, b) => a.orderIndex - b.orderIndex);
            const isOpen = openModuleIds.has(mod.id);
            const modCompleted = modLessons.filter((l) => completedLessonIds.has(l.id)).length;

            return (
              <div key={mod.id} className="panel" style={{ overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'var(--bg-elevated)',
                    border: 'none',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--accent)' }}>
                      MODULE 0{idx + 1}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 600, marginTop: 2 }}>{mod.title}</div>
                    <div className="text-muted" style={{ fontSize: 12, marginTop: 2 }}>{mod.description}</div>
                  </div>
                  <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
                    <span className="mono text-muted" style={{ fontSize: 12 }}>
                      {modCompleted}/{modLessons.length}
                    </span>
                    {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                </button>

                {isOpen && (
                  <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    {modLessons.length === 0 ? (
                      <div className="text-muted text-sm" style={{ padding: 14 }}>
                        No lessons added to this module yet.
                      </div>
                    ) : (
                      modLessons.map((lesson) => {
                        const done = completedLessonIds.has(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            to={`/student/courses/${cid}/lessons/${lesson.id}`}
                            className="list-row list-row-interactive"
                            style={{ padding: '11px 16px' }}
                          >
                            <div className="flex" style={{ alignItems: 'center', gap: 10 }}>
                              {done ? (
                                <CheckCircle2 size={15} color="var(--success)" />
                              ) : (
                                <Circle size={15} color="var(--text-dim)" />
                              )}
                              <span style={{ fontSize: 13.5, fontWeight: 500 }}>{lesson.title}</span>
                            </div>
                            <span className="mono text-muted" style={{ fontSize: 12 }}>
                              {lesson.durationMinutes} min →
                            </span>
                          </Link>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Topic Quizzes */}
        <aside className="panel" style={{ padding: 16 }}>
          <h2 style={{ fontSize: 15, marginBottom: 12 }}>Topic Assessments</h2>
          {courseQuizzes.length === 0 ? (
            <p className="text-muted text-sm">
              Assessments for this track are listed in Practice &amp; Quizzes.
            </p>
          ) : (
            <div className="list-panel" style={{ marginBottom: 12 }}>
              {courseQuizzes.map((q) => (
                <div key={q.id} className="list-row" style={{ display: 'block', padding: 12 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{q.title}</div>
                  <div className="flex-between mt-2">
                    <div className="flex gap-2" style={{ alignItems: 'center' }}>
                      <Badge>{q.difficulty}</Badge>
                      <span className="mono text-muted" style={{ fontSize: 11.5 }}>{q.timeLimitMinutes}m</span>
                    </div>
                    <Link to={`/student/quizzes/${q.id}/take`} className="btn btn-primary btn-sm">
                      Start
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Link to="/student/quizzes" className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
            All Quizzes
          </Link>
        </aside>
      </div>
    </div>
  );
}
