import apiClient from './apiClient';

/**
 * Controls whether the frontend runs against the Spring Boot REST API
 * (`VITE_USE_MOCK_API=false`) or offline browser mock persistence (`true`, default for static hosting).
 */
export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

function unwrap(response) {
  return response?.data?.data;
}

export const authApi = {
  login: async (payload) => unwrap(await apiClient.post('/auth/login', payload)),
  register: async (payload) => unwrap(await apiClient.post('/auth/register', payload)),
  googleLogin: async (payload) => unwrap(await apiClient.post('/auth/google', payload)),
  me: async () => unwrap(await apiClient.get('/auth/me'))
};

export const courseApi = {
  getPublicCourses: async (params = {}) => unwrap(await apiClient.get('/public/courses', { params })),
  getPublicCourseDetails: async (courseId) => unwrap(await apiClient.get(`/public/courses/${courseId}`)),
  getStudentCourseDetails: async (courseId) => unwrap(await apiClient.get(`/student/courses/${courseId}`)),
  getLessonDetails: async (lessonId) => unwrap(await apiClient.get(`/student/lessons/${lessonId}`)),
  enroll: async (courseId) => unwrap(await apiClient.post(`/student/courses/${courseId}/enroll`)),
  getEnrollments: async () => unwrap(await apiClient.get('/student/enrollments')),
  toggleLessonComplete: async (lessonId) => unwrap(await apiClient.post(`/student/lessons/${lessonId}/complete`))
};

export const quizApi = {
  listQuizzes: async (params = {}) => unwrap(await apiClient.get('/student/quizzes', { params })),
  getQuizSession: async (quizId) => unwrap(await apiClient.get(`/student/quizzes/${quizId}`)),
  submitQuiz: async (quizId, payload) => unwrap(await apiClient.post(`/student/quizzes/${quizId}/submit`, payload)),
  getAttempts: async (params = {}) => unwrap(await apiClient.get('/student/quizzes/attempts', { params })),
  getAttemptDetails: async (attemptId) => unwrap(await apiClient.get(`/student/quizzes/attempts/${attemptId}`))
};

export const interviewApi = {
  searchQuestions: async (params = {}) => unwrap(await apiClient.get('/student/interview-questions', { params })),
  getBookmarks: async (itemType) =>
    unwrap(await apiClient.get('/student/bookmarks', { params: itemType ? { itemType } : {} })),
  toggleBookmark: async (payload) => unwrap(await apiClient.post('/student/bookmarks/toggle', payload)),
  updateRevisionStatus: async (payload) => unwrap(await apiClient.patch('/student/bookmarks/revision', payload))
};

export const chatbotApi = {
  ask: async (message) => unwrap(await apiClient.post('/public/chatbot/ask', { message })),
  suggestions: async () => unwrap(await apiClient.get('/public/chatbot/suggestions'))
};

export const adminApi = {
  getStats: async () => unwrap(await apiClient.get('/admin/stats')),
  listUsers: async (params = {}) => unwrap(await apiClient.get('/admin/users', { params })),
  getLoginLogs: async (params = {}) => unwrap(await apiClient.get('/admin/login-logs', { params })),
  updateUserStatus: async (userId, payload) => unwrap(await apiClient.patch(`/admin/users/${userId}`, payload)),
  listCourses: async () => unwrap(await apiClient.get('/admin/courses')),
  createCourse: async (payload) => unwrap(await apiClient.post('/admin/courses', payload)),
  updateCourse: async (courseId, payload) => unwrap(await apiClient.put(`/admin/courses/${courseId}`, payload)),
  deleteCourse: async (courseId) => unwrap(await apiClient.delete(`/admin/courses/${courseId}`))
};
