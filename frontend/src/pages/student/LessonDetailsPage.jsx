import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import CodeBlock from '../../components/common/CodeBlock';
import { EmptyState } from '../../components/common/ErrorState';

const LESSON_OUTPUT_MAP = {
  1001: 'Aarav - 42',
  1002: 'Paid 1500.0 INR via UPI',
  1003: 'Score for aarav@devprep.io: 94',
  1004: '[Advanced Java, Hibernate, JPA, Spring Boot, ...]',
  2001: 'Welcome, Aarav Sharma',
  2002: '{"status":"UP"}',
  3001: 'Aarav Sharma',
  3002: 'Transaction committed atomically across both accounts.',
  4001: 'Hibernate: insert into courses ... ; Hibernate: update courses set estimated_hours=22',
  4002: 'Single SQL JOIN executed (N+1 avoided)',
  5001: 'Loaded 4 ordered Lesson entities from Persistence Context',
  6002: 'CourseService.getPublishedCourses() took 14ms',
  8002: 'SecurityContextHolder populated for ROLE_STUDENT',
  10001: 'Core Java | 18 | rank 1\nSpring Boot | 15 | rank 2',
  10002: 'type: ref | key: idx_iq_tech_diff | rows: 4 | Using index condition',
  13001: '1: sync\n2: sync\n3: microtask\n4: macrotask'
};

export default function LessonDetailsPage() {
  const { courseId, lessonId } = useParams();
  const cid = Number(courseId);
  const lid = Number(lessonId);

  const {
    courses,
    modules,
    lessons,
    completedLessonIds,
    toggleLessonComplete,
    isBookmarked,
    toggleBookmark,
    enrollInCourse,
    isEnrolled,
    getCourseProgress
  } = useAppData();
  const { showToast } = useToast();

  const course = courses.find((c) => c.id === cid);
  const courseModules = modules
    .filter((m) => m.courseId === cid)
    .sort((a, b) => a.orderIndex - b.orderIndex);
  const orderedLessons = courseModules.flatMap((m) =>
    lessons.filter((l) => l.moduleId === m.id).sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const currentIndex = orderedLessons.findIndex((l) => l.id === lid);
  const lesson = orderedLessons[currentIndex];

  if (!course || !lesson) {
    return (
      <EmptyState
        title="Lesson not found"
        message="Unable to locate this lesson in the course syllabus."
        action={<Link to={`/student/courses/${cid}`} className="btn btn-primary btn-sm">Back to Course</Link>}
      />
    );
  }

  const completed = completedLessonIds.has(lid);
  const bookmarked = isBookmarked('LESSON', lid);
  const prevLesson = currentIndex > 0 ? orderedLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < orderedLessons.length - 1 ? orderedLessons[currentIndex + 1] : null;
  const currentModule = courseModules.find((m) => m.id === lesson.moduleId);
  const courseProgress = getCourseProgress(cid);
  const outputText = lesson.outputExample || LESSON_OUTPUT_MAP[lesson.id];

  const handleToggleComplete = () => {
    if (!isEnrolled(cid)) enrollInCourse(cid);
    const nowDone = toggleLessonComplete(lid);
    showToast({
      title: nowDone ? 'Lesson marked completed' : 'Marked incomplete',
      message: lesson.title,
      type: nowDone ? 'success' : 'info'
    });
  };

  const handleToggleBookmark = () => {
    const saved = toggleBookmark('LESSON', lid);
    showToast({
      title: saved ? 'Saved to Bookmarks' : 'Removed from Bookmarks',
      message: lesson.title,
      type: saved ? 'success' : 'info'
    });
  };

  const codeLang = ['HTML'].includes(course.category)
    ? 'html'
    : ['CSS'].includes(course.category)
    ? 'css'
    : ['JavaScript', 'React'].includes(course.category)
    ? 'javascript'
    : ['MySQL and SQL'].includes(course.category)
    ? 'sql'
    : 'java';

  const tocItems = [
    { id: 'overview', label: 'Concept Overview' },
    ...(lesson.codeExample ? [{ id: 'implementation', label: 'Code Example' }] : []),
    ...(outputText ? [{ id: 'output', label: 'Expected Output' }] : []),
    ...(lesson.keyTakeaways?.length ? [{ id: 'notes', label: 'Important Notes' }] : [])
  ];

  return (
    <div>
      {/* Top Breadcrumb Bar */}
      <div className="flex-between mb-4" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div className="flex" style={{ alignItems: 'center', gap: 8, fontSize: 12.5 }}>
          <Link to="/student/learning" className="text-muted">Roadmap</Link>
          <span className="text-muted">/</span>
          <Link to={`/student/courses/${cid}`} className="text-muted">{course.title}</Link>
          <span className="text-muted">/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{lesson.title}</span>
        </div>

        <div className="flex gap-2">
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleToggleBookmark}>
            {bookmarked ? <BookmarkCheck size={14} color="var(--accent)" /> : <Bookmark size={14} />}
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${completed ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleToggleComplete}
          >
            <CheckCircle2 size={14} color={completed ? 'var(--success)' : '#fff'} />
            {completed ? 'Completed' : 'Mark as completed'}
          </button>
        </div>
      </div>

      {/* 3-Column Documentation Layout */}
      <div className="docs-layout">
        {/* Left Sidebar: Course & Topic Navigation */}
        <aside className="docs-left">
          <div style={{ paddingBottom: 10, marginBottom: 10, borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{course.title}</div>
            <div className="mono text-muted" style={{ fontSize: 11.5, marginTop: 2 }}>
              {courseProgress.completed}/{courseProgress.total} completed
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {courseModules.map((mod) => {
              const modLessons = lessons
                .filter((l) => l.moduleId === mod.id)
                .sort((a, b) => a.orderIndex - b.orderIndex);
              return (
                <div key={mod.id}>
                  <div
                    className="text-muted"
                    style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}
                  >
                    {mod.title}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {modLessons.map((l) => {
                      const active = l.id === lid;
                      const done = completedLessonIds.has(l.id);
                      return (
                        <Link
                          key={l.id}
                          to={`/student/courses/${cid}/lessons/${l.id}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '6px 8px',
                            borderRadius: 'var(--radius-xs)',
                            fontSize: 12.5,
                            background: active ? 'var(--bg-elevated)' : 'transparent',
                            borderLeft: active ? '2px solid var(--accent)' : '2px solid transparent',
                            color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                            fontWeight: active ? 600 : 400
                          }}
                        >
                          {done ? (
                            <CheckCircle2 size={13} color="var(--success)" style={{ flexShrink: 0 }} />
                          ) : (
                            <Circle size={13} color="var(--text-dim)" style={{ flexShrink: 0 }} />
                          )}
                          <span>{l.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Center Area: Technical Documentation Content */}
        <article className="docs-main">
          <div className="flex" style={{ alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span className="badge">{currentModule?.title}</span>
            <span className="mono text-muted" style={{ fontSize: 11.5 }}>
              {lesson.durationMinutes} min read
            </span>
          </div>

          <h1 style={{ fontSize: 24, fontWeight: 700, paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
            {lesson.title}
          </h1>

          <section id="overview" style={{ marginTop: 20 }}>
            <h2 style={{ fontSize: 16, marginBottom: 8 }}>Concept Overview</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.75 }}>
              {lesson.content}
            </p>
          </section>

          {lesson.codeExample && (
            <section id="implementation" style={{ marginTop: 24 }}>
              <h2 style={{ fontSize: 16, marginBottom: 6 }}>Code Example</h2>
              <CodeBlock
                code={lesson.codeExample}
                language={codeLang}
                filename={`${course.title.replace(/\s+/g, '')}Example.${codeLang === 'javascript' ? 'js' : codeLang}`}
              />
            </section>
          )}

          {outputText && (
            <section id="output" style={{ marginTop: 20 }}>
              <h2 style={{ fontSize: 16, marginBottom: 6 }}>Expected Output</h2>
              <div className="doc-output">
                <div className="doc-output-header">stdout / verification</div>
                <div className="doc-output-body">{outputText}</div>
              </div>
            </section>
          )}

          {lesson.keyTakeaways?.length > 0 && (
            <section id="notes" style={{ marginTop: 24 }}>
              <h2 style={{ fontSize: 16, marginBottom: 8 }}>Important Notes</h2>
              <div className="doc-note">
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {lesson.keyTakeaways.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Previous / Next Footer Navigation */}
          <div
            className="flex-between"
            style={{
              marginTop: 28,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
              gap: 12
            }}
          >
            {prevLesson ? (
              <Link to={`/student/courses/${cid}/lessons/${prevLesson.id}`} className="btn btn-secondary btn-sm">
                <ArrowLeft size={14} /> Prev: {prevLesson.title}
              </Link>
            ) : (
              <div />
            )}

            <div className="flex gap-2">
              <button
                type="button"
                className={`btn btn-sm ${completed ? 'btn-secondary' : 'btn-primary'}`}
                onClick={handleToggleComplete}
              >
                <CheckCircle2 size={14} color={completed ? 'var(--success)' : '#fff'} />
                {completed ? 'Completed' : 'Mark as completed'}
              </button>

              {nextLesson ? (
                <Link to={`/student/courses/${cid}/lessons/${nextLesson.id}`} className="btn btn-secondary btn-sm">
                  Next: {nextLesson.title} <ArrowRight size={14} />
                </Link>
              ) : (
                <Link to="/student/quizzes" className="btn btn-secondary btn-sm">
                  Practice Quiz <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </article>

        {/* Right Sidebar: Table of Contents & Progress */}
        <aside className="docs-right">
          <div className="panel" style={{ padding: 14 }}>
            <div className="text-muted" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
              On This Page
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="panel" style={{ padding: 14 }}>
            <div className="flex-between mono" style={{ fontSize: 12, marginBottom: 6 }}>
              <span className="text-muted">Course Progress</span>
              <span>{courseProgress.percent}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${courseProgress.percent}%` }} />
            </div>
            <div className="text-muted" style={{ fontSize: 11.5, marginTop: 8 }}>
              Lesson {currentIndex + 1} of {orderedLessons.length}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
