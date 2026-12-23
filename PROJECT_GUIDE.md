# DevPrep — Complete Project Guide (Simple Language)

## 1. What is DevPrep?

**DevPrep** is an online learning and interview preparation website built for Java Full Stack students.
Instead of searching scattered notes, tutorials, quiz sites, and interview blogs separately, a student can use one platform to:

1. Follow a **step-by-step roadmap** from programming basics to job readiness.
2. Read **structured Java lessons** with code examples and outputs.
3. Practice **timed MCQ quizzes** with automatic scoring and explanations.
4. Study **technical interview questions**, bookmark important ones, and mark them as revised.
5. Track their **study streak, weekly goals, and progress charts**.
6. Ask quick questions to a **built-in rule-based study assistant (chatbot)**.

The website also has an **Admin side** in the backend so an administrator can add or update courses, modules, lessons, quizzes, interview questions, and manage student accounts.

---

## 2. Live Website Link

- **Live Frontend (Hosted on Netlify):** https://devprep-java-learning.netlify.app
- Anyone can open this link directly without needing a Netlify login.
- **Public login safety:** On the live frontend, only **Student** login and registration are allowed in mock mode so regular visitors cannot click into an Admin demo account.

---

## 3. Project Folder Structure (Where Everything Lives)

Inside the `Devprep` folder:

- `frontend/` — The React website (everything the user sees and clicks in the browser).
- `backend/` — The Java Spring Boot server (handles logins, database storage, quiz grading, and admin controls).
- `netlify.toml` — Deployment settings telling Netlify how to build and serve the React website.
- `.gitignore` — Keeps temporary/sensitive files (`node_modules`, `dist`, `target`, `.env`, `.netlify`) out of Git.
- `README.md` — Technical quick-start setup documentation.
- `ARCHITECTURE.md` — High-level architectural blueprint.
- `PROJECT_GUIDE.md` — This easy-to-read explanation file.

---

## 4. Technologies Used (In Plain Terms)

### Frontend (User Interface)
- **React 18 + Vite:** Builds fast, interactive screens using reusable components.
- **React Router v6:** Handles page URLs like `/`, `/roadmap`, `/courses`, `/login`, `/student/dashboard`, etc.
- **Axios:** Sends HTTP requests (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) from the frontend to the backend API.
- **Recharts:** Draws progress and weekly learning activity charts.
- **Lucide Icons:** Clean developer icons across sidebars, buttons, and roadmap stages.
- **Light & Dark Theme CSS Variables:** Lets users switch between Charcoal Dark and Crisp Light themes from the top bar or Settings (saved in `localStorage`).

### Backend (Server & Logic)
- **Java 25 + Spring Boot 4:** Runs the web server and REST APIs.
- **Spring Security + JWT (`jjwt`):** Checks who is logged in and protects Student vs Admin routes using encrypted passwords (**BCrypt**) and signed tokens (**JWT**).
- **Spring Data JPA + Hibernate:** Converts Java objects into database rows automatically without writing repetitive SQL.
- **Bean Validation (`@Valid`, `@NotBlank`, `@Email`, etc.):** Blocks empty or invalid inputs before they reach the database.
- **MySQL 8:** Main relational database for storing users, courses, progress, quizzes, and bookmarks.
- **H2 In-Memory Database + JUnit 5 + Mockito:** Runs automated tests safely without needing a live MySQL instance during testing.

---

## 5. How the Frontend Works

### A. Two Ways the Frontend Can Run
Controlled inside `frontend/.env` using `VITE_USE_MOCK_API`:
1. **Standalone / Mock Mode (`VITE_USE_MOCK_API=true` — default for Netlify):**
   - Data comes from `frontend/src/data/mockData.js` and `frontend/src/data/roadmapData.js`, and changes are saved inside your browser's `localStorage`.
   - This lets the site run live on Netlify with zero backend server required.
2. **Full-Stack Connected Mode (`VITE_USE_MOCK_API=false`):**
   - Connects directly to the Spring Boot server (`VITE_API_BASE_URL=http://localhost:8080/api`) using `frontend/src/services/apiService.js` and `apiClient.js`.

### B. Main Pages Inside DevPrep

#### Public Pages (No Login Needed)
1. **Landing Page (`/`):** Shows the main hero banner, an interactive lesson preview, featured courses, and buttons to **Start Learning** or **Explore Roadmap**.
2. **Java Full Stack Developer Roadmap (`/roadmap`):**
   - A 19-stage step-by-step learning path from beginner to job-ready:
     `01 Programming Fundamentals` → `02 Core Java` → `03 Advanced Java` → `04 DSA with Java` → `05 DBMS and MySQL` → `06 HTML and CSS` → `07 JavaScript` → `08 React.js` → `09 JDBC` → `10 Hibernate and JPA` → `11 Spring Framework` → `12 Spring Boot` → `13 REST APIs` → `14 Spring Security` → `15 Microservices` → `16 Git and GitHub` → `17 Docker and AWS Basics` → `18 Full Stack Projects` → `19 Interview Preparation`.
   - Shows **Completed**, **In Progress**, and **Locked** stage states based on real lessons/quizzes/exercises completed, plus topics, subtopics, coding exercises, and interview questions for each stage.
3. **Curriculum Overview (`/courses`):** Lists all 14 core courses with search, difficulty filter, and phase filter.
4. **Architecture (`/about`):** Explains how DevPrep is designed.
5. **Login (`/login`) & Register (`/register`):** Student login and account signup screens.

#### Student Portal Pages (`/student/...`)
1. **Workspace Dashboard (`/student/dashboard`):**
   - Shows the logged-in student's real name, dynamically calculated study streak, enrolled courses count, lessons completed, average quiz score, revised interview questions, weekly study target (editable), weekly learning activity, continue-learning links, and recent quiz results.
2. **My Learning (`/student/learning`):** Shows all 14 Java Full Stack tracks grouped in 5 phases with progress bars and Enroll/Continue buttons.
3. **Course Details (`/student/courses/:courseId`):** Displays modules and lessons inside a course (for example, **Core Java** follows `Module 1: Lang Fundamentals`, `Module 2: OOPs`, `Module 3: Core Java Library`, and `Module 4: Java 8 Features`).
4. **Lesson Details (`/student/courses/:courseId/lessons/:lessonId`):** Documentation-style reader with explanations, Java code snippets, expected console outputs, key takeaways, Previous/Next navigation, and a **Mark as completed** toggle.
5. **Practice & Quizzes (`/student/quizzes`):** Topic-wise Easy, Medium, and Hard timed tests.
6. **Quiz Interface (`/student/quizzes/:quizId/take`):** Countdown timer, question navigator, mark-for-review flag, and clean MCQ selection (answers are hidden before submission).
7. **Quiz Results (`/student/quizzes/results/:attemptId`):** Shows score percentage, pass/fail status, and detailed explanations for every question.
8. **Interview Prep (`/student/interview-prep`):** Searchable Q&A bank filtered by technology, topic, and difficulty, with one-click bookmarking and revision status (`PENDING` / `REVISED`).
9. **Bookmarks (`/student/bookmarks`):** Saved lessons and interview questions in one place.
10. **Analytics (`/student/analytics`):** Charts showing study minutes and quiz accuracy.
11. **Settings (`/student/profile`):** Update profile info, password form, and switch between **Dark** and **Light** theme.

#### Global Components
- **Top Navbar & Sidebar:** Navigation links, notifications bell, Light/Dark theme toggle button, and logout.
- **Floating Chatbot (`Ask DevPrep`):** Bottom-right helper that understands Java, Spring Boot, SQL, Roadmap, Quiz, and Interview Prep keywords and gives direct navigation links.

---

## 6. How the Backend Works

The backend (`Devprep/backend`) follows standard **3-layer Spring Boot architecture**:

```text
HTTP Request -> Controller (handles routes & validation)
             -> Service (runs business rules & calculations)
             -> Repository (talks to MySQL using Spring Data JPA)
             -> Database (14 normalized MySQL tables)
```

### A. The 14 Database Tables
1. `users` — Accounts (`STUDENT` or `ADMIN`), encrypted `password_hash`, profile fields, status (`ACTIVE` / `INACTIVE`).
2. `courses` — All courses (`Core Java`, `Spring Boot`, `React`, etc.) with unique `slug` and `roadmap_order`.
3. `modules` — Chapters belonging to a course.
4. `lessons` — Detailed lessons belonging to a module (content, code example, output example, takeaways).
5. `enrollments` — Tracks which user enrolled in which course and their `progress_percent`.
6. `lesson_progress` — Records which lessons a user marked completed and when.
7. `quizzes` — Quiz metadata (course, topic, difficulty, time limit, passing score).
8. `questions` — MCQ questions belonging to a quiz.
9. `options` — Multiple choices for each question (contains `is_correct`, never sent before quiz submission).
10. `quiz_attempts` — Stores each user's submitted test score, time spent, and pass/fail result.
11. `quiz_responses` — Stores which option the user picked for each question in an attempt.
12. `interview_questions` — Interview Q&A categorized by technology, topic, and difficulty.
13. `bookmarks` — Links a user to saved interview questions or lessons plus `revision_status`.
14. `chatbot_rules` — Stored keywords, priority, reply templates, and suggested route links for the chatbot.

### B. Security & Quiz Protection Rules
- **Passwords are never stored as plain text:** `BCryptPasswordEncoder` hashes every password with a random salt before saving.
- **No secret keys in code:** Database passwords and `JWT_SECRET` are read from environment variables (`backend/.env`), never hardcoded.
- **Role protection (`SecurityConfig.java`):**
  - Public routes (`/api/public/**`, `/api/auth/login`, `/api/auth/register`) need no token.
  - Public registration (`/api/auth/register`) **always** creates a `STUDENT` account—a user cannot make themselves `ADMIN`.
  - Student routes (`/api/student/**`) require a valid Bearer JWT (`STUDENT` or `ADMIN`).
  - Admin routes (`/api/admin/**`) reject regular students with `403 Forbidden` and allow only `ADMIN`.
- **Quiz cheat prevention:** When loading a quiz (`GET /api/student/quizzes/{id}`), the backend strips `isCorrect` and `explanation`. Grading happens strictly on the server inside `QuizService.submitQuiz(...)`.
- **Starter Data Seeding (`CurriculumSeeder.java`):** When the server starts against an empty MySQL database (`dev` profile), it automatically inserts initial courses, modules, lessons, a sample quiz, interview questions, and chatbot rules.

---

## 7. Automated Tests & Build Proof

All backend features are verified with **34 automated JUnit 5 + Mockito + Spring Security tests** (using an H2 in-memory database in MySQL compatibility mode):
- Authentication, duplicate email rejection, validation errors, and JWT verification (`AuthServiceTest`, `AuthSecurityIntegrationTest`)
- Published vs draft course access, lesson next/previous navigation, enrollment, and progress sync (`CourseLearningServiceTest`, `CourseLearningIntegrationTest`)
- Hidden answers before submission, server-side MCQ grading, per-user attempt isolation, interview filters, and bookmarks (`QuizServiceTest`, `QuizAndInterviewIntegrationTest`)
- Admin role enforcement (`403` for students) and CRUD for courses, modules, lessons, quizzes, MCQs, interview questions, and user statuses (`AdminSecurityAndCrudIntegrationTest`)
- Rule-based chatbot keyword matching, priority tie-breaking, fallback responses, and admin rule rules (`ChatbotServiceTest`, `ChatbotIntegrationTest`)
- JPA schema relationships and unique constraints (`JpaSchemaAndRepositoryTest`, `DevprepBackendApplicationTests`)

---

## 8. Quick Commands Cheat Sheet

### Run Frontend Locally
```bash
cd Devprep/frontend
npm install
npm run dev
```
Build production files (`dist/`):
```bash
npm run build
```

### Run Backend Tests & Server
1. Copy `Devprep/backend/.env.example` to `.env` and fill in your MySQL credentials (`DB_USERNAME`, `DB_PASSWORD`) and a 32+ character `JWT_SECRET`.
2. Run tests:
```bash
cd Devprep/backend
./mvnw test
```
3. Build deployable JAR or run server:
```bash
./mvnw package -DskipTests
./mvnw spring-boot:run
```
