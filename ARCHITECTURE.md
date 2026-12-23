# DevPrep — Architecture & System Design

## 1. System Overview

**DevPrep** is a full-stack Java learning and technical interview preparation platform designed for programming students and platform administrators.

- **Primary Roles:** `STUDENT`, `ADMIN`
- **Core Capabilities:**
  - Structured Java Full Stack roadmap across 14 core technology tracks (Core Java → React).
  - Interactive lessons with explanations, code snippets, and live completion tracking.
  - Timed MCQ assessments with topic/difficulty filtering, automatic scoring, and anti-spoiler answer security (answers/explanations withheld until submission).
  - Curated Interview Preparation library with technology/topic/difficulty filters, search, bookmarks, and revision status tracking.
  - Visual progress analytics powered by Recharts.
  - Rule-based floating assistant chatbot backed by deterministic keyword/intent matching (`chatbot_rules`).
  - Full Admin management suite protected by role-based access control.

---

## 2. High-Level Architecture

```text
+-------------------------------------------------------------------------+
|                        FRONTEND (React 18 SPA)                          |
|  Pages (Public / Student / Admin)  |  Global Layout & Floating Chatbot  |
|  Context Providers (Auth, Learning/Data, Toast/Notifications)           |
|  Service Layer (Axios Client + Mock Adapter -> Seamless API Swap)       |
+------------------------------------+------------------------------------+
                                     | HTTPS / REST JSON + Bearer JWT
                                     v
+-------------------------------------------------------------------------+
|                    BACKEND (Spring Boot 3 - Planned Step 3+)            |
|  Security Filter Chain (JWT Filter + CORS + RBAC @PreAuthorize)         |
|  Controllers  -->  Services (Business Logic)  -->  Repositories (JPA)   |
|  GlobalExceptionHandler (@RestControllerAdvice) + Bean Validation       |
+------------------------------------+------------------------------------+
                                     | JDBC / Hibernate ORM
                                     v
+-------------------------------------------------------------------------+
|                         DATABASE (MySQL 8 - Planned Step 4+)            |
|  14 Normalized Tables with Foreign Keys, Unique Constraints & Indexes   |
+-------------------------------------------------------------------------+
```

---

## 3. Complete Project Structure

```text
Devprep/
├── ARCHITECTURE.md                 # System design, schema, and API blueprint
├── README.md                       # Setup, run instructions, and roadmap
├── frontend/                       # React.js SPA (Implemented in Step 1-2)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx                # App entry point
│       ├── App.jsx                 # Route definitions & role guards
│       ├── styles/
│       │   ├── tokens.css          # Dark navy, violet & blue design tokens
│       │   └── global.css          # Utilities, layout, tables, cards, animations
│       ├── data/
│       │   └── mockData.js         # 14 courses, modules, lessons, quizzes, interview Qs, rules
│       ├── services/
│       │   ├── apiClient.js        # Configured Axios instance with JWT & error interceptors
│       │   └── mockService.js      # LocalStorage-backed mock API matching backend contracts
│       ├── context/
│       │   ├── AuthContext.jsx     # Auth state, JWT/session persistence, role helpers
│       │   ├── AppDataContext.jsx  # Courses, progress, quiz attempts, bookmarks, admin CRUD
│       │   └── ToastContext.jsx    # Global toast & notification center state
│       ├── components/
│       │   ├── layout/
│       │   │   ├── PublicLayout.jsx
│       │   │   ├── DashboardLayout.jsx
│       │   │   ├── Navbar.jsx
│       │   │   ├── Sidebar.jsx
│       │   │   └── Footer.jsx
│       │   ├── common/
│       │   │   ├── ProtectedRoute.jsx
│       │   │   ├── LoadingState.jsx
│       │   │   ├── ErrorState.jsx
│       │   │   ├── Modal.jsx
│       │   │   ├── Badge.jsx
│       │   │   ├── CodeBlock.jsx
│       │   │   └── StatCard.jsx
│       │   └── chatbot/
│       │       └── FloatingChatbot.jsx
│       └── pages/
│           ├── public/
│           │   ├── LandingPage.jsx
│           │   ├── AboutPage.jsx
│           │   ├── CoursesOverviewPage.jsx
│           │   ├── LoginPage.jsx
│           │   └── RegisterPage.jsx
│           ├── student/
│           │   ├── StudentDashboardPage.jsx
│           │   ├── MyLearningPage.jsx
│           │   ├── CourseDetailsPage.jsx
│           │   ├── LessonDetailsPage.jsx
│           │   ├── PracticeQuizzesPage.jsx
│           │   ├── QuizInterfacePage.jsx
│           │   ├── QuizResultsPage.jsx
│           │   ├── InterviewPrepPage.jsx
│           │   ├── BookmarksPage.jsx
│           │   ├── ProgressAnalyticsPage.jsx
│           │   └── ProfileSettingsPage.jsx
│           └── admin/
│               ├── AdminDashboardPage.jsx
│               ├── UserManagementPage.jsx
│               ├── CourseManagementPage.jsx
│               ├── ModuleManagementPage.jsx
│               ├── LessonManagementPage.jsx
│               ├── QuizManagementPage.jsx
│               └── QuestionManagementPage.jsx
└── backend/                        # Spring Boot API (Planned for Steps 3-10)
```

---

## 4. Relational Database Schema (14 Tables — Planned for Step 4)

| Table | Primary Key | Key Columns & Relationships | Constraints / Indexes |
|---|---|---|---|
| `users` | `id` | `full_name`, `email`, `password_hash`, `role` (`STUDENT`/`ADMIN`), `status`, `target_role`, `created_at` | `UNIQUE(email)`, `INDEX(role)` |
| `courses` | `id` | `title`, `slug`, `category`, `difficulty`, `description`, `roadmap_order`, `is_published`, `estimated_hours` | `UNIQUE(slug)`, `INDEX(category, roadmap_order)` |
| `modules` | `id` | `course_id` (FK → `courses.id`), `title`, `description`, `order_index` | `INDEX(course_id, order_index)` |
| `lessons` | `id` | `module_id` (FK → `modules.id`), `title`, `content`, `code_example`, `key_takeaways`, `duration_minutes`, `order_index` | `INDEX(module_id, order_index)` |
| `enrollments` | `id` | `user_id` (FK → `users.id`), `course_id` (FK → `courses.id`), `enrolled_at`, `progress_percent` | `UNIQUE(user_id, course_id)` |
| `lesson_progress` | `id` | `user_id` (FK → `users.id`), `lesson_id` (FK → `lessons.id`), `completed`, `completed_at` | `UNIQUE(user_id, lesson_id)` |
| `quizzes` | `id` | `course_id` (FK → `courses.id`), `title`, `topic`, `difficulty` (`EASY`/`MEDIUM`/`HARD`), `time_limit_minutes`, `passing_score`, `is_active` | `INDEX(course_id, difficulty)` |
| `questions` | `id` | `quiz_id` (FK → `quizzes.id`), `question_text`, `code_snippet`, `explanation`, `order_index` | `INDEX(quiz_id)` |
| `options` | `id` | `question_id` (FK → `questions.id`), `option_text`, `is_correct` (hidden in quiz-take DTOs) | `INDEX(question_id)` |
| `quiz_attempts` | `id` | `user_id` (FK → `users.id`), `quiz_id` (FK → `quizzes.id`), `score`, `total_questions`, `correct_count`, `time_spent_seconds`, `passed`, `submitted_at` | `INDEX(user_id, quiz_id)` |
| `quiz_responses` | `id` | `attempt_id` (FK → `quiz_attempts.id`), `question_id` (FK → `questions.id`), `selected_option_id` (FK → `options.id`), `is_correct` | `UNIQUE(attempt_id, question_id)` |
| `interview_questions` | `id` | `technology`, `topic`, `difficulty`, `question_text`, `answer_text`, `code_example`, `created_at` | `INDEX(technology, difficulty)` |
| `bookmarks` | `id` | `user_id` (FK → `users.id`), `item_type` (`INTERVIEW_QUESTION`/`LESSON`), `interview_question_id` (FK), `lesson_id` (FK), `revision_status`, `created_at` | `UNIQUE(user_id, item_type, interview_question_id)` |
| `chatbot_rules` | `id` | `intent_name`, `keywords`, `response_template`, `suggested_route`, `priority`, `is_active` | `UNIQUE(intent_name)`, `INDEX(priority)` |

---

## 5. Security & Quiz Integrity Design

1. **Authentication:** Stateless JWT (`Authorization: Bearer <token>`), BCrypt password hashing on the backend.
2. **Role-Based Access Control (RBAC):**
   - Public routes: `/`, `/about`, `/courses`, `/login`, `/register`.
   - Student routes (`/student/**`): Require authenticated `STUDENT` or `ADMIN`.
   - Admin routes (`/admin/**` and `/api/admin/**`): Strictly restricted to `ADMIN`.
3. **Secure Quiz Answer Handling:**
   - When fetching a quiz to take (`GET /api/quizzes/{id}/start`), the DTO **excludes** `isCorrect` flags and `explanation` fields.
   - Answers and explanations are computed server-side (and in the mock grading engine in Step 2) **only** upon `submitQuiz`, returning the scored `QuizAttemptResult`.

---

## 6. Incremental Development Plan

1. **Step 1 (Current):** Project analysis, architecture, and workspace structure.
2. **Step 2 (Current):** Complete React.js frontend with dark-navy/violet/blue SaaS UI, all 23 pages, global components, rule-based chatbot, Recharts analytics, and interactive mock data.
3. **Step 3:** Spring Boot project setup, layered packages, global exception handling, and CORS/security scaffolding.
4. **Step 4:** MySQL configuration and all 14 JPA entities & repositories.
5. **Step 5:** JWT authentication, BCrypt, Spring Security, and Auth APIs.
6. **Step 6:** Course, Module, Lesson, Enrollment, and Progress APIs.
7. **Step 7:** Quiz engine (secure DTOs, scoring) & Interview Prep / Bookmark APIs.
8. **Step 8:** Admin CRUD & platform analytics APIs.
9. **Step 9:** Rule-based Chatbot backend service & `chatbot_rules` seeding.
10. **Step 10:** End-to-end Frontend ↔ Backend integration, JUnit 5/Mockito tests, Postman collection, and deployment prep.
