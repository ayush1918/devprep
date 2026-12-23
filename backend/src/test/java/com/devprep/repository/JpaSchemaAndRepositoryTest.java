package com.devprep.repository;

import com.devprep.entity.Bookmark;
import com.devprep.entity.ChatbotRule;
import com.devprep.entity.Course;
import com.devprep.entity.CourseModule;
import com.devprep.entity.Enrollment;
import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.Lesson;
import com.devprep.entity.LessonProgress;
import com.devprep.entity.LoginLog;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.entity.QuizAttempt;
import com.devprep.entity.QuizResponse;
import com.devprep.entity.User;
import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.entity.enums.Difficulty;
import com.devprep.entity.enums.RevisionStatus;
import com.devprep.entity.enums.Role;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class JpaSchemaAndRepositoryTest {

    @Autowired private UserRepository userRepository;
    @Autowired private CourseRepository courseRepository;
    @Autowired private CourseModuleRepository moduleRepository;
    @Autowired private LessonRepository lessonRepository;
    @Autowired private EnrollmentRepository enrollmentRepository;
    @Autowired private LessonProgressRepository lessonProgressRepository;
    @Autowired private QuizRepository quizRepository;
    @Autowired private QuestionRepository questionRepository;
    @Autowired private OptionRepository optionRepository;
    @Autowired private QuizAttemptRepository quizAttemptRepository;
    @Autowired private QuizResponseRepository quizResponseRepository;
    @Autowired private InterviewQuestionRepository interviewQuestionRepository;
    @Autowired private BookmarkRepository bookmarkRepository;
    @Autowired private ChatbotRuleRepository chatbotRuleRepository;
    @Autowired private LoginLogRepository loginLogRepository;

    @Test
    void all14EntitiesPersistAndQueryAcrossRelationships() {
        User user = new User();
        user.setFullName("Aarav Sharma");
        user.setEmail("aarav@devprep.io");
        user.setPasswordHash("hashed-password");
        user.setRole(Role.STUDENT);
        user = userRepository.save(user);

        Course course = new Course();
        course.setTitle("Core Java");
        course.setSlug("core-java");
        course.setCategory("Core Java");
        course.setTrackPhase("Phase 1: Java Foundations");
        course.setDifficulty(CourseDifficulty.BEGINNER);
        course.setRoadmapOrder(1);
        course.setEstimatedHours(18);
        course = courseRepository.save(course);

        CourseModule module = new CourseModule();
        module.setCourse(course);
        module.setTitle("OOP & JVM Architecture");
        module.setOrderIndex(1);
        module = moduleRepository.save(module);

        Lesson lesson = new Lesson();
        lesson.setModule(module);
        lesson.setTitle("JVM Memory Model");
        lesson.setContent("Heap vs Stack explanation.");
        lesson.setDurationMinutes(18);
        lesson.setOrderIndex(1);
        lesson = lessonRepository.save(lesson);

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);
        enrollment.setProgressPercent(50);
        enrollment = enrollmentRepository.save(enrollment);

        LessonProgress progress = new LessonProgress();
        progress.setUser(user);
        progress.setLesson(lesson);
        progress.setCompleted(true);
        progress.setCompletedAt(Instant.now());
        lessonProgressRepository.save(progress);

        Quiz quiz = new Quiz();
        quiz.setCourse(course);
        quiz.setTitle("Core Java OOP Quiz");
        quiz.setTopic("Core Java");
        quiz.setDifficulty(Difficulty.EASY);
        quiz.setTimeLimitMinutes(10);
        quiz.setPassingScore(70);
        quiz = quizRepository.save(quiz);

        Question question = new Question();
        question.setQuiz(quiz);
        question.setQuestionText("Where are Java objects allocated?");
        question.setExplanation("Objects are allocated on the Heap.");
        question.setOrderIndex(1);
        question = questionRepository.save(question);

        Option option = new Option();
        option.setQuestion(question);
        option.setOptionText("Heap Memory");
        option.setCorrect(true);
        option = optionRepository.save(option);

        QuizAttempt attempt = new QuizAttempt();
        attempt.setUser(user);
        attempt.setQuiz(quiz);
        attempt.setScore(100);
        attempt.setTotalQuestions(1);
        attempt.setCorrectCount(1);
        attempt.setTimeSpentSeconds(45);
        attempt.setPassed(true);
        attempt = quizAttemptRepository.save(attempt);

        QuizResponse response = new QuizResponse();
        response.setAttempt(attempt);
        response.setQuestion(question);
        response.setSelectedOption(option);
        response.setCorrect(true);
        quizResponseRepository.save(response);

        InterviewQuestion iq = new InterviewQuestion();
        iq.setTechnology("Core Java");
        iq.setTopic("Strings");
        iq.setDifficulty(Difficulty.EASY);
        iq.setQuestionText("Why is String immutable?");
        iq.setAnswerText("Security, thread safety, and hashCode caching.");
        iq = interviewQuestionRepository.save(iq);

        Bookmark bookmark = new Bookmark();
        bookmark.setUser(user);
        bookmark.setItemType(BookmarkItemType.INTERVIEW_QUESTION);
        bookmark.setInterviewQuestion(iq);
        bookmark.setRevisionStatus(RevisionStatus.REVISED);
        bookmarkRepository.save(bookmark);

        ChatbotRule rule = new ChatbotRule();
        rule.setIntentName("CORE_JAVA");
        rule.setKeywords("java,oop,jvm");
        rule.setResponseTemplate("Start with Core Java.");
        rule.setSuggestedRoute("/student/courses/1");
        rule.setPriority(1);
        chatbotRuleRepository.save(rule);

        LoginLog loginLog = new LoginLog();
        loginLog.setUser(user);
        loginLog.setLoginMethod("GOOGLE");
        loginLog.setStatus("SUCCESS");
        loginLog.setIpAddress("127.0.0.1");
        loginLogRepository.save(loginLog);

        assertNotNull(enrollment.getId());
        assertEquals(1, lessonRepository.countByModuleCourseId(course.getId()));
        assertEquals(1, lessonProgressRepository.countByUserIdAndCompletedTrueAndLessonModuleCourseId(user.getId(), course.getId()));
        assertEquals(1, quizResponseRepository.findByAttemptId(attempt.getId()).size());
        assertEquals(1, interviewQuestionRepository.findByTechnologyIgnoreCase("Core Java", PageRequest.of(0, 10)).getTotalElements());
        assertEquals(1, bookmarkRepository.countByUserIdAndItemTypeAndRevisionStatus(user.getId(), BookmarkItemType.INTERVIEW_QUESTION, RevisionStatus.REVISED));
        assertTrue(chatbotRuleRepository.findByActiveTrueOrderByPriorityAsc().size() >= 1);
        assertEquals(1, loginLogRepository.countDistinctActiveUsersSince(Instant.now().minusSeconds(60)));
        assertEquals(1, loginLogRepository.searchLogs("GOOGLE", "aarav", PageRequest.of(0, 10)).getTotalElements());
    }

    @Test
    void duplicateUserEmailViolatesUniqueConstraint() {
        User first = new User();
        first.setFullName("Student One");
        first.setEmail("duplicate@devprep.io");
        first.setPasswordHash("hash1");
        userRepository.saveAndFlush(first);

        User second = new User();
        second.setFullName("Student Two");
        second.setEmail("duplicate@devprep.io");
        second.setPasswordHash("hash2");

        assertThrows(DataIntegrityViolationException.class, () -> userRepository.saveAndFlush(second));
    }
}
