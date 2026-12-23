# DevPrep — Java Full Stack Learning & Interview Preparation Platform

**DevPrep** is a full-stack Java learning, timed assessment, and technical interview preparation platform built with **React 18 (Vite)** on the frontend and **Spring Boot 4 + Spring Security (JWT) + Spring Data JPA + MySQL 8** on the backend.

- **Live Frontend (Netlify):** https://devprep-java-learning.netlify.app
- **System Architecture Doc:** [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 1. Technology Stack

- **Frontend (`./frontend`):** React 18, Vite, React Router v6, Axios, Recharts, Lucide Icons, Light/Dark CSS Token System
- **Backend (`./backend`):** Java 25, Spring Boot 4.0.10, Spring Web, Spring Data JPA / Hibernate, Spring Security 6, JJWT 0.12.6, Bean Validation, Maven
- **Database:** MySQL 8 (H2 in-memory MySQL mode for automated tests)
- **Testing:** JUnit 5, Mockito, Spring Security MockMvc

---

## 2. Implemented Features

### Frontend
- **Public:** Landing Page, Curriculum Overview (14 tracks), 19-stage **Java Full Stack Developer Roadmap** (`/roadmap`), Architecture Overview, Student Registration, and Login (Light & Dark theme toggle across all pages).
- **Student Workspace:** Dynamic Dashboard (live streak, weekly learning activity, editable study goals, continue learning), Documentation-style Course & Lesson viewer with Java syntax highlighting and console outputs, Timed MCQ Quizzes, Post-Submit Explanations & Results, Searchable Interview Preparation Bank, Bookmarks & Revision Tracker, Progress Analytics, and Settings.
- **Global:** Responsive Navbar, Role-Aware Sidebar, Toast Notifications, Loading/Error states, and Floating Rule-Based Chatbot.

### Backend (`Controller -> Service -> Repository -> Database`)
- **Database Schema (14 JPA Entities):** `users`, `courses`, `modules`, `lessons`, `enrollments`, `lesson_progress`, `quizzes`, `questions`, `options`, `quiz_attempts`, `quiz_responses`, `interview_questions`, `bookmarks`, `chatbot_rules`.
- **Auth & Security (`/api/auth/**`):** BCrypt password hashing, stateless HS256 JWT authentication, role-based access control (`STUDENT`, `ADMIN`), global `@RestControllerAdvice` validation & error mapping.
- **Learning & Curriculum (`/api/public/courses/**`, `/api/student/**`):** Published course catalog, ordered modules & lessons with previous/next navigation, enrollments, and synchronized lesson completion tracking.
- **Quizzes & Interview Prep (`/api/student/quizzes/**`, `/api/student/interview-questions`, `/api/student/bookmarks/**`):** Answer-safe quiz delivery (answers never exposed before submission), server-side grading, attempt history, filtered interview search, and bookmark revision status.
- **Admin APIs (`/api/admin/**`):** Role-protected CRUD for courses, modules, lessons, quizzes, MCQ questions/options, interview questions, user management, and platform statistics.
- **Rule-Based Chatbot (`/api/public/chatbot/**`, `/api/admin/chatbot-rules`):** Database-backed keyword & priority matching engine with zero external paid AI dependencies.

---

## 3. Running Locally

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173`.
- Set `VITE_USE_MOCK_API=true` for standalone browser mode.
- Set `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL=http://localhost:8080/api` to connect to the live Spring Boot backend.

### Backend Setup (MySQL + Spring Boot)
1. Create a MySQL database (`devprep_db` is auto-created if `createDatabaseIfNotExist=true` is enabled in `DB_URL`).
2. Configure environment variables (see `backend/.env.example`):
   ```env
   DB_URL=jdbc:mysql://localhost:3306/devprep_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
   DB_USERNAME=your_mysql_username
   DB_PASSWORD=your_mysql_password
   JWT_SECRET=replace_with_at_least_32_character_random_secret
   APP_CORS_ALLOWED_ORIGINS=http://localhost:5173,https://devprep-java-learning.netlify.app
   ```
   *(Never hardcode database credentials or JWT secrets in source code.)*
3. Run tests and start the server:
   ```bash
   cd backend
   ./mvnw test
   ./mvnw spring-boot:run
   ```
   On first startup against an empty database (`dev` profile), `CurriculumSeeder` seeds initial published courses, lessons, sample quiz, interview questions, and chatbot rules cleanly without hardcoding user credentials.

---

## 4. Key REST API Endpoints

| Access | Method & Path | Purpose |
| :--- | :--- | :--- |
| Public | `GET /api/public/health` | Backend health & status |
| Public | `GET /api/public/courses`, `GET /api/public/courses/{id}` | Browse published courses & syllabus |
| Public | `POST /api/public/chatbot/ask` | Rule-based study assistant query |
| Public | `POST /api/auth/register`, `POST /api/auth/login` | Student signup & JWT login |
| Auth | `GET /api/auth/me` | Current authenticated user profile |
| Student | `GET /api/student/lessons/{id}`, `POST /api/student/lessons/{id}/complete` | Study lesson & toggle completion |
| Student | `POST /api/student/courses/{id}/enroll`, `GET /api/student/enrollments` | Enroll & list enrolled progress |
| Student | `GET /api/student/quizzes/{id}`, `POST /api/student/quizzes/{id}/submit` | Take quiz & submit for grading |
| Student | `GET /api/student/interview-questions`, `POST /api/student/bookmarks/toggle` | Search Q&A & manage bookmarks |
| Admin | `/api/admin/**` (`courses`, `modules`, `lessons`, `quizzes`, `questions`, `users`, `stats`, `chatbot-rules`) | Role-protected platform management |

---

## 5. Production Deployment

- **Frontend (Netlify):** Configured via [netlify.toml](./netlify.toml) (`base = "frontend"`, `publish = "dist"`, `command = "npm run build"`) and [frontend/public/_redirects](./frontend/public/_redirects) for SPA routing.
- **Backend (Spring Boot):** Build an executable JAR with `cd backend && ./mvnw package -DskipTests`, deploy to your JVM host / Docker container with MySQL 8 and environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `APP_CORS_ALLOWED_ORIGINS`).
