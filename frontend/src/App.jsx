import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';

import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import ToastContainer from './components/common/ToastContainer';
import FloatingChatbot from './components/chatbot/FloatingChatbot';
import { NotFoundPage, UnauthorizedPage } from './components/common/ErrorState';

// Public Pages
import LandingPage from './pages/public/LandingPage';
import AboutPage from './pages/public/AboutPage';
import CoursesOverviewPage from './pages/public/CoursesOverviewPage';
import RoadmapPage from './pages/public/RoadmapPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Student Pages
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import MyLearningPage from './pages/student/MyLearningPage';
import CourseDetailsPage from './pages/student/CourseDetailsPage';
import LessonDetailsPage from './pages/student/LessonDetailsPage';
import PracticeQuizzesPage from './pages/student/PracticeQuizzesPage';
import QuizInterfacePage from './pages/student/QuizInterfacePage';
import QuizResultsPage from './pages/student/QuizResultsPage';
import InterviewPrepPage from './pages/student/InterviewPrepPage';
import BookmarksPage from './pages/student/BookmarksPage';
import ProgressAnalyticsPage from './pages/student/ProgressAnalyticsPage';
import ProfileSettingsPage from './pages/student/ProfileSettingsPage';
import StudyFilesPage from './pages/student/StudyFilesPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import CourseManagementPage from './pages/admin/CourseManagementPage';
import ModuleManagementPage from './pages/admin/ModuleManagementPage';
import LessonManagementPage from './pages/admin/LessonManagementPage';
import QuizManagementPage from './pages/admin/QuizManagementPage';
import QuestionManagementPage from './pages/admin/QuestionManagementPage';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <AppDataProvider>
            <ToastContainer />
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/courses" element={<CoursesOverviewPage />} />
                <Route path="/roadmap" element={<RoadmapPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/unauthorized" element={<UnauthorizedPage />} />
              </Route>

              {/* Student Portal Routes */}
              <Route
                path="/student"
                element={
                  <ProtectedRoute allowedRoles={['STUDENT', 'ADMIN']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<StudentDashboardPage />} />
                <Route path="learning" element={<MyLearningPage />} />
                <Route path="study-files" element={<StudyFilesPage />} />
                <Route path="courses/:courseId" element={<CourseDetailsPage />} />
                <Route path="courses/:courseId/lessons/:lessonId" element={<LessonDetailsPage />} />
                <Route path="quizzes" element={<PracticeQuizzesPage />} />
                <Route path="quizzes/:quizId/take" element={<QuizInterfacePage />} />
                <Route path="quizzes/results/:attemptId" element={<QuizResultsPage />} />
                <Route path="interview-prep" element={<InterviewPrepPage />} />
                <Route path="bookmarks" element={<BookmarksPage />} />
                <Route path="analytics" element={<ProgressAnalyticsPage />} />
                <Route path="profile" element={<ProfileSettingsPage />} />
              </Route>

              {/* Admin Portal Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['ADMIN']}>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="users" element={<UserManagementPage />} />
                <Route path="courses" element={<CourseManagementPage />} />
                <Route path="modules" element={<ModuleManagementPage />} />
                <Route path="lessons" element={<LessonManagementPage />} />
                <Route path="quizzes" element={<QuizManagementPage />} />
                <Route path="questions" element={<QuestionManagementPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <FloatingChatbot />
            </AppDataProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
