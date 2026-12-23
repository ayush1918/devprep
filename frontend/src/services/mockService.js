/**
 * Mock service helpers mirroring planned Spring Boot backend behavior.
 * Ensures quiz answers & explanations are NEVER exposed before submission.
 */

export function sanitizeQuizForAttempt(quiz, allQuestions) {
  if (!quiz) return null;
  const quizQuestions = allQuestions
    .filter((q) => q.quizId === quiz.id)
    .map((q) => ({
      id: q.id,
      quizId: q.quizId,
      questionText: q.questionText,
      codeSnippet: q.codeSnippet,
      // Intentionally omit `explanation` and `isCorrect` flags during live quiz taking
      options: q.options.map((opt) => ({
        id: opt.id,
        optionText: opt.optionText
      }))
    }));

  return {
    ...quiz,
    questions: quizQuestions
  };
}

export function gradeQuizAttempt({ userId, quiz, allQuestions, selectedAnswers, timeSpentSeconds }) {
  const quizQuestions = allQuestions.filter((q) => q.quizId === quiz.id);
  let correctCount = 0;

  const responses = quizQuestions.map((q) => {
    const selectedOptionId = selectedAnswers[q.id] ?? null;
    const correctOption = q.options.find((o) => o.isCorrect);
    const isCorrect = Boolean(selectedOptionId && correctOption && selectedOptionId === correctOption.id);
    if (isCorrect) correctCount += 1;

    return {
      questionId: q.id,
      selectedOptionId,
      correctOptionId: correctOption ? correctOption.id : null,
      isCorrect
    };
  });

  const totalQuestions = quizQuestions.length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    id: Date.now(),
    userId,
    quizId: quiz.id,
    quizTitle: quiz.title,
    topic: quiz.topic,
    difficulty: quiz.difficulty,
    score,
    correctCount,
    totalQuestions,
    passed: score >= quiz.passingScore,
    timeSpentSeconds,
    submittedAt: new Date().toISOString(),
    responses
  };
}

export function matchChatbotRule(inputText, rules) {
  const normalized = (inputText || '').trim().toLowerCase();
  if (!normalized) {
    return {
      text: 'Ask me about Core Java, Spring Boot, Hibernate, Spring Security, Microservices, SQL, React, Quizzes, or Interview Prep!',
      route: '/student/learning',
      label: 'Browse Roadmap'
    };
  }

  let bestRule = null;
  let bestScore = 0;

  for (const rule of rules) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (normalized.includes(kw.toLowerCase())) {
        score += kw.includes(' ') ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule) {
    return {
      text: bestRule.response,
      route: bestRule.suggestedRoute,
      label: bestRule.suggestedLabel
    };
  }

  return {
    text: "I didn't match a specific topic keyword for that yet, but I can guide you to our structured 14-module Java Full Stack curriculum, timed Quizzes, or Interview Q&A bank!",
    route: '/student/interview-prep',
    label: 'Explore Interview Questions'
  };
}

export function loadPersistedState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function savePersistedState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in mock mode
  }
}

export function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateLearningStreak(lessonProgress = [], quizAttempts = []) {
  const activeDates = new Set();
  for (const lp of lessonProgress) {
    if (lp.completedAt) activeDates.add(lp.completedAt.slice(0, 10));
  }
  for (const a of quizAttempts) {
    if (a.submittedAt) activeDates.add(a.submittedAt.slice(0, 10));
  }

  if (activeDates.size === 0) {
    return { currentStreak: 0, totalActiveDays: 0, lastActiveDate: null };
  }

  const sortedDates = [...activeDates].sort();
  const lastActiveDate = sortedDates[sortedDates.length - 1];

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let cursor = null;
  if (activeDates.has(formatLocalDate(today))) {
    cursor = new Date(today);
  } else if (activeDates.has(formatLocalDate(yesterday))) {
    cursor = new Date(yesterday);
  }

  let currentStreak = 0;
  while (cursor && activeDates.has(formatLocalDate(cursor))) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    currentStreak,
    totalActiveDays: activeDates.size,
    lastActiveDate
  };
}

export function calculateWeeklyActivity(lessonProgress = [], quizAttempts = [], lessons = []) {
  const lessonById = new Map(lessons.map((l) => [l.id, l]));
  const minutesByDate = new Map();

  const addMinutes = (dateStr, mins) => {
    if (!dateStr || !mins) return;
    minutesByDate.set(dateStr, (minutesByDate.get(dateStr) || 0) + mins);
  };

  for (const lp of lessonProgress) {
    const lesson = lessonById.get(lp.lessonId);
    if (lp.completedAt && lesson) {
      addMinutes(lp.completedAt.slice(0, 10), Number(lesson.durationMinutes) || 0);
    }
  }

  for (const attempt of quizAttempts) {
    if (attempt.submittedAt) {
      const mins = Math.max(1, Math.round((Number(attempt.timeSpentSeconds) || 0) / 60));
      addMinutes(attempt.submittedAt.slice(0, 10), mins);
    }
  }

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const dayOfWeek = now.getDay();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const currentMonday = new Date(now);
  currentMonday.setDate(now.getDate() + diffToMonday);

  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayStr = formatLocalDate(now);

  const days = dayLabels.map((label, idx) => {
    const d = new Date(currentMonday);
    d.setDate(currentMonday.getDate() + idx);
    const dateStr = formatLocalDate(d);
    return {
      day: label,
      date: dateStr,
      minutes: minutesByDate.get(dateStr) || 0,
      isToday: dateStr === todayStr
    };
  });

  const currentWeekMinutes = days.reduce((sum, item) => sum + item.minutes, 0);

  let previousWeekMinutes = 0;
  let hasPreviousWeekData = false;
  for (let i = 1; i <= 7; i += 1) {
    const prevDate = new Date(currentMonday);
    prevDate.setDate(currentMonday.getDate() - i);
    const prevMins = minutesByDate.get(formatLocalDate(prevDate)) || 0;
    if (prevMins > 0) hasPreviousWeekData = true;
    previousWeekMinutes += prevMins;
  }

  const percentChange =
    hasPreviousWeekData && previousWeekMinutes > 0
      ? Math.round(((currentWeekMinutes - previousWeekMinutes) / previousWeekMinutes) * 100)
      : null;

  return {
    days,
    currentWeekMinutes,
    previousWeekMinutes,
    hasPreviousWeekData,
    percentChange
  };
}
