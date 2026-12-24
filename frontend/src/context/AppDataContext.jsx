import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BOOKMARKS,
  INITIAL_CHATBOT_RULES,
  INITIAL_COURSES,
  INITIAL_ENROLLMENTS,
  INITIAL_INTERVIEW_QUESTIONS,
  INITIAL_LESSONS,
  INITIAL_LESSON_PROGRESS,
  INITIAL_MODULES,
  INITIAL_QUESTIONS,
  INITIAL_QUIZZES,
  INITIAL_QUIZ_ATTEMPTS
} from '../data/mockData';
import {
  calculateLearningStreak,
  calculateWeeklyActivity,
  formatLocalDate,
  gradeQuizAttempt,
  loadPersistedState,
  savePersistedState
} from '../services/mockService';
import { USE_MOCK_API, courseApi, interviewApi, quizApi } from '../services/apiService';
import { useAuth } from './AuthContext';

const AppDataContext = createContext(null);

const KEYS = {
  courses: 'devprep_courses_v3',
  modules: 'devprep_modules_v3',
  lessons: 'devprep_lessons_v3',
  enrollments: 'devprep_enrollments',
  lessonProgress: 'devprep_lesson_progress',
  quizzes: 'devprep_quizzes',
  questions: 'devprep_questions',
  attempts: 'devprep_quiz_attempts',
  interviewQuestions: 'devprep_interview_questions_v2',
  bookmarks: 'devprep_bookmarks',
  weeklyGoals: 'devprep_weekly_goals',
  roadmapExercises: 'devprep_roadmap_exercises'
};

export function AppDataProvider({ children }) {
  const { user } = useAuth();
  const activeUserId = user?.id || 1;

  const [courses, setCourses] = useState(() => loadPersistedState(KEYS.courses, INITIAL_COURSES));
  const [modules, setModules] = useState(() => loadPersistedState(KEYS.modules, INITIAL_MODULES));
  const [lessons, setLessons] = useState(() => loadPersistedState(KEYS.lessons, INITIAL_LESSONS));
  const [enrollments, setEnrollments] = useState(() => loadPersistedState(KEYS.enrollments, INITIAL_ENROLLMENTS));
  const [lessonProgress, setLessonProgress] = useState(() =>
    loadPersistedState(KEYS.lessonProgress, INITIAL_LESSON_PROGRESS)
  );
  const [quizzes, setQuizzes] = useState(() => loadPersistedState(KEYS.quizzes, INITIAL_QUIZZES));
  const [questions, setQuestions] = useState(() => loadPersistedState(KEYS.questions, INITIAL_QUESTIONS));
  const [quizAttempts, setQuizAttempts] = useState(() =>
    loadPersistedState(KEYS.attempts, INITIAL_QUIZ_ATTEMPTS)
  );
  const [interviewQuestions, setInterviewQuestions] = useState(() =>
    loadPersistedState(KEYS.interviewQuestions, INITIAL_INTERVIEW_QUESTIONS)
  );
  const [bookmarks, setBookmarks] = useState(() => loadPersistedState(KEYS.bookmarks, INITIAL_BOOKMARKS));
  const [weeklyGoals, setWeeklyGoals] = useState(() => loadPersistedState(KEYS.weeklyGoals, {}));
  const [roadmapExercises, setRoadmapExercises] = useState(() => loadPersistedState(KEYS.roadmapExercises, {}));

  useEffect(() => savePersistedState(KEYS.courses, courses), [courses]);
  useEffect(() => savePersistedState(KEYS.modules, modules), [modules]);
  useEffect(() => savePersistedState(KEYS.lessons, lessons), [lessons]);
  useEffect(() => savePersistedState(KEYS.enrollments, enrollments), [enrollments]);
  useEffect(() => savePersistedState(KEYS.lessonProgress, lessonProgress), [lessonProgress]);
  useEffect(() => savePersistedState(KEYS.quizzes, quizzes), [quizzes]);
  useEffect(() => savePersistedState(KEYS.questions, questions), [questions]);
  useEffect(() => savePersistedState(KEYS.attempts, quizAttempts), [quizAttempts]);
  useEffect(() => savePersistedState(KEYS.interviewQuestions, interviewQuestions), [interviewQuestions]);
  useEffect(() => savePersistedState(KEYS.bookmarks, bookmarks), [bookmarks]);
  useEffect(() => savePersistedState(KEYS.weeklyGoals, weeklyGoals), [weeklyGoals]);
  useEffect(() => savePersistedState(KEYS.roadmapExercises, roadmapExercises), [roadmapExercises]);

  useEffect(() => {
    if (USE_MOCK_API) return;
    courseApi
      .getPublicCourses()
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          const normalized = list.map((c) => ({
            ...c,
            difficulty: c.difficulty
              ? c.difficulty.charAt(0) + c.difficulty.slice(1).toLowerCase()
              : 'Beginner',
            isPublished: c.published
          }));
          setCourses((prev) => {
            const byId = new Map(normalized.map((c) => [c.id, c]));
            const merged = prev.map((existing) =>
              byId.has(existing.id) ? { ...existing, ...byId.get(existing.id) } : existing
            );
            const existingIds = new Set(prev.map((c) => c.id));
            const extras = normalized.filter((c) => !existingIds.has(c.id));
            return [...merged, ...extras];
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (USE_MOCK_API || !user?.id || user?.isGuest) return;
    Promise.allSettled([
      courseApi.getEnrollments(),
      quizApi.listQuizzes({ size: 50 }),
      quizApi.getAttempts({ size: 50 }),
      interviewApi.searchQuestions({ size: 50 }),
      interviewApi.getBookmarks()
    ]).then(([enrRes, quizRes, attRes, iqRes, bmRes]) => {
      if (enrRes.status === 'fulfilled' && Array.isArray(enrRes.value)) {
        setEnrollments(
          enrRes.value.map((e) => ({
            id: e.id,
            userId: user.id,
            courseId: e.courseId,
            enrolledAt: String(e.enrolledAt || '').slice(0, 10)
          }))
        );
      }
      if (quizRes.status === 'fulfilled' && Array.isArray(quizRes.value?.items)) {
        setQuizzes(quizRes.value.items);
      }
      if (attRes.status === 'fulfilled' && Array.isArray(attRes.value?.items)) {
        setQuizAttempts(
          attRes.value.items.map((a) => ({
            id: a.attemptId,
            userId: user.id,
            quizId: a.quizId,
            quizTitle: a.quizTitle,
            topic: a.topic,
            difficulty: a.difficulty,
            score: a.score,
            correctCount: a.correctCount,
            totalQuestions: a.totalQuestions,
            passed: a.passed,
            timeSpentSeconds: a.timeSpentSeconds,
            submittedAt: a.submittedAt
          }))
        );
      }
      if (iqRes.status === 'fulfilled' && Array.isArray(iqRes.value?.items)) {
        setInterviewQuestions(
          iqRes.value.items.map((q) => ({
            id: q.id,
            technology: q.technology,
            topic: q.topic,
            difficulty: q.difficulty,
            question: q.questionText,
            answer: q.answerText,
            codeExample: q.codeExample
          }))
        );
      }
      if (bmRes.status === 'fulfilled' && Array.isArray(bmRes.value)) {
        setBookmarks(
          bmRes.value.map((b) => ({
            id: b.id,
            userId: user.id,
            itemType: b.itemType,
            itemId: b.itemId,
            revisionStatus: b.revisionStatus,
            createdAt: String(b.createdAt || '').slice(0, 10)
          }))
        );
      }
    });
  }, [user?.id, user?.isGuest]);

  // Derived student progress helpers
  const userEnrollments = enrollments.filter((e) => e.userId === activeUserId);
  const userLessonProgress = lessonProgress.filter((lp) => lp.userId === activeUserId);
  const userCompletedLessonIds = new Set(userLessonProgress.map((lp) => lp.lessonId));
  const userQuizAttempts = quizAttempts
    .filter((a) => a.userId === activeUserId)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  const userBookmarks = bookmarks.filter((b) => b.userId === activeUserId);
  const completedExerciseIds = new Set(
    Array.isArray(roadmapExercises[activeUserId]) ? roadmapExercises[activeUserId] : []
  );
  const weeklyGoalMinutes = Number(weeklyGoals[activeUserId]) || 180;
  const streakInfo = calculateLearningStreak(userLessonProgress, userQuizAttempts);
  const weeklyActivity = calculateWeeklyActivity(userLessonProgress, userQuizAttempts, lessons);

  const toggleRoadmapExercise = (exerciseId) => {
    const eid = String(exerciseId);
    const current = Array.isArray(roadmapExercises[activeUserId]) ? roadmapExercises[activeUserId] : [];
    const exists = current.includes(eid);
    const nextList = exists ? current.filter((id) => id !== eid) : [...current, eid];
    setRoadmapExercises((prev) => ({ ...prev, [activeUserId]: nextList }));
    return !exists;
  };

  const updateWeeklyGoalMinutes = (minutes) => {
    const parsed = Math.max(15, Math.min(2400, Number(minutes) || 180));
    setWeeklyGoals((prev) => ({ ...prev, [activeUserId]: parsed }));
    return parsed;
  };

  const isEnrolled = (courseId) => userEnrollments.some((e) => e.courseId === Number(courseId));

  const enrollInCourse = (courseId) => {
    const cid = Number(courseId);
    if (isEnrolled(cid)) return;
    if (!USE_MOCK_API && !user?.isGuest) {
      courseApi.enroll(cid).catch(() => {});
    }
    setEnrollments((prev) => [
      ...prev,
      { userId: activeUserId, courseId: cid, enrolledAt: new Date().toISOString().slice(0, 10) }
    ]);
  };

  const getCourseProgress = (courseId) => {
    const courseModules = modules.filter((m) => m.courseId === Number(courseId));
    const moduleIds = new Set(courseModules.map((m) => m.id));
    const courseLessons = lessons.filter((l) => moduleIds.has(l.moduleId));
    const total = courseLessons.length;
    const completed = courseLessons.filter((l) => userCompletedLessonIds.has(l.id)).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent };
  };

  const toggleLessonComplete = (lessonId) => {
    const lid = Number(lessonId);
    const exists = lessonProgress.some((lp) => lp.userId === activeUserId && lp.lessonId === lid);
    if (!USE_MOCK_API && !user?.isGuest) {
      courseApi.toggleLessonComplete(lid).catch(() => {});
    }
    if (exists) {
      setLessonProgress((prev) =>
        prev.filter((lp) => !(lp.userId === activeUserId && lp.lessonId === lid))
      );
      return false;
    }
    setLessonProgress((prev) => [
      ...prev,
      { userId: activeUserId, lessonId: lid, completedAt: formatLocalDate(new Date()) }
    ]);
    return true;
  };

  const submitQuiz = (quizId, selectedAnswers, timeSpentSeconds) => {
    const quiz = quizzes.find((q) => q.id === Number(quizId));
    if (!quiz) throw new Error('Quiz not found');
    const attempt = gradeQuizAttempt({
      userId: activeUserId,
      quiz,
      allQuestions: questions,
      selectedAnswers,
      timeSpentSeconds
    });
    setQuizAttempts((prev) => [attempt, ...prev]);
    return attempt;
  };

  const isBookmarked = (itemType, itemId) =>
    userBookmarks.some((b) => b.itemType === itemType && b.itemId === Number(itemId));

  const getBookmark = (itemType, itemId) =>
    userBookmarks.find((b) => b.itemType === itemType && b.itemId === Number(itemId));

  const toggleBookmark = (itemType, itemId) => {
    const iid = Number(itemId);
    const existing = getBookmark(itemType, iid);
    if (!USE_MOCK_API && !user?.isGuest) {
      interviewApi.toggleBookmark({ itemType, itemId: iid }).catch(() => {});
    }
    if (existing) {
      setBookmarks((prev) => prev.filter((b) => b.id !== existing.id));
      return false;
    }
    const created = {
      id: Date.now(),
      userId: activeUserId,
      itemType,
      itemId: iid,
      revisionStatus: 'PENDING',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setBookmarks((prev) => [created, ...prev]);
    return true;
  };

  const toggleRevisionStatus = (itemType, itemId) => {
    const iid = Number(itemId);
    const existing = getBookmark(itemType, iid);
    const nextStatus =
      existing && existing.revisionStatus === 'REVISED' ? 'PENDING' : 'REVISED';
    if (!USE_MOCK_API && !user?.isGuest) {
      interviewApi
        .updateRevisionStatus({ itemType, itemId: iid, revisionStatus: nextStatus })
        .catch(() => {});
    }
    if (!existing) {
      const created = {
        id: Date.now(),
        userId: activeUserId,
        itemType,
        itemId: iid,
        revisionStatus: 'REVISED',
        createdAt: new Date().toISOString().slice(0, 10)
      };
      setBookmarks((prev) => [created, ...prev]);
      return 'REVISED';
    }
    setBookmarks((prev) =>
      prev.map((b) => (b.id === existing.id ? { ...b, revisionStatus: nextStatus } : b))
    );
    return nextStatus;
  };

  // Admin CRUD handlers
  const saveCourse = (courseData) => {
    if (courseData.id) {
      setCourses((prev) => prev.map((c) => (c.id === courseData.id ? { ...c, ...courseData } : c)));
      return courseData;
    }
    const created = {
      ...courseData,
      id: Date.now(),
      slug: courseData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      roadmapOrder: courses.length + 1
    };
    setCourses((prev) => [...prev, created]);
    return created;
  };

  const deleteCourse = (courseId) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    const removedModIds = new Set(modules.filter((m) => m.courseId === courseId).map((m) => m.id));
    setModules((prev) => prev.filter((m) => m.courseId !== courseId));
    setLessons((prev) => prev.filter((l) => !removedModIds.has(l.moduleId)));
  };

  const saveModule = (moduleData) => {
    if (moduleData.id) {
      setModules((prev) => prev.map((m) => (m.id === moduleData.id ? { ...m, ...moduleData } : m)));
      return moduleData;
    }
    const created = { ...moduleData, id: Date.now(), courseId: Number(moduleData.courseId) };
    setModules((prev) => [...prev, created]);
    return created;
  };

  const deleteModule = (moduleId) => {
    setModules((prev) => prev.filter((m) => m.id !== moduleId));
    setLessons((prev) => prev.filter((l) => l.moduleId !== moduleId));
  };

  const saveLesson = (lessonData) => {
    if (lessonData.id) {
      setLessons((prev) => prev.map((l) => (l.id === lessonData.id ? { ...l, ...lessonData } : l)));
      return lessonData;
    }
    const created = { ...lessonData, id: Date.now(), moduleId: Number(lessonData.moduleId) };
    setLessons((prev) => [...prev, created]);
    return created;
  };

  const deleteLesson = (lessonId) => {
    setLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  const saveQuiz = (quizData) => {
    if (quizData.id) {
      setQuizzes((prev) => prev.map((q) => (q.id === quizData.id ? { ...q, ...quizData } : q)));
      return quizData;
    }
    const created = { ...quizData, id: Date.now(), courseId: Number(quizData.courseId) };
    setQuizzes((prev) => [...prev, created]);
    return created;
  };

  const deleteQuiz = (quizId) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== quizId));
    setQuestions((prev) => prev.filter((qn) => qn.quizId !== quizId));
  };

  const saveQuestion = (questionData) => {
    if (questionData.id) {
      setQuestions((prev) => prev.map((q) => (q.id === questionData.id ? { ...q, ...questionData } : q)));
      return questionData;
    }
    const baseOptId = Date.now() * 10;
    const optionsWithIds = questionData.options.map((opt, idx) => ({
      ...opt,
      id: opt.id || baseOptId + idx
    }));
    const created = {
      ...questionData,
      id: Date.now(),
      quizId: Number(questionData.quizId),
      options: optionsWithIds
    };
    setQuestions((prev) => [...prev, created]);
    return created;
  };

  const deleteQuestion = (questionId) => {
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
  };

  const saveInterviewQuestion = (iqData) => {
    if (iqData.id) {
      setInterviewQuestions((prev) => prev.map((q) => (q.id === iqData.id ? { ...q, ...iqData } : q)));
      return iqData;
    }
    const created = { ...iqData, id: Date.now() };
    setInterviewQuestions((prev) => [created, ...prev]);
    return created;
  };

  const deleteInterviewQuestion = (iqId) => {
    setInterviewQuestions((prev) => prev.filter((q) => q.id !== iqId));
  };

  return (
    <AppDataContext.Provider
      value={{
        courses,
        modules,
        lessons,
        enrollments: userEnrollments,
        allEnrollments: enrollments,
        userLessonProgress,
        completedLessonIds: userCompletedLessonIds,
        streakInfo,
        weeklyActivity,
        weeklyGoalMinutes,
        updateWeeklyGoalMinutes,
        quizzes,
        questions,
        quizAttempts: userQuizAttempts,
        allQuizAttempts: quizAttempts,
        interviewQuestions,
        bookmarks: userBookmarks,
        completedExerciseIds,
        toggleRoadmapExercise,
        chatbotRules: INITIAL_CHATBOT_RULES,
        isEnrolled,
        enrollInCourse,
        getCourseProgress,
        toggleLessonComplete,
        submitQuiz,
        isBookmarked,
        getBookmark,
        toggleBookmark,
        toggleRevisionStatus,
        saveCourse,
        deleteCourse,
        saveModule,
        deleteModule,
        saveLesson,
        deleteLesson,
        saveQuiz,
        deleteQuiz,
        saveQuestion,
        deleteQuestion,
        saveInterviewQuestion,
        deleteInterviewQuestion
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
