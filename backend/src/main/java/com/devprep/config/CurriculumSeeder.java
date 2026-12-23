package com.devprep.config;

import com.devprep.entity.ChatbotRule;
import com.devprep.entity.Course;
import com.devprep.entity.CourseModule;
import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.Lesson;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.entity.enums.Difficulty;
import com.devprep.repository.ChatbotRuleRepository;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.InterviewQuestionRepository;
import com.devprep.repository.QuizRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Seeds initial non-credential curriculum, quiz, interview Q&A, and chatbot rule data
 * when booting against an empty database outside automated tests.
 */
@Component
@Profile("!test")
public class CurriculumSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(CurriculumSeeder.class);

    private final CourseRepository courseRepository;
    private final QuizRepository quizRepository;
    private final InterviewQuestionRepository interviewQuestionRepository;
    private final ChatbotRuleRepository chatbotRuleRepository;

    public CurriculumSeeder(
            CourseRepository courseRepository,
            QuizRepository quizRepository,
            InterviewQuestionRepository interviewQuestionRepository,
            ChatbotRuleRepository chatbotRuleRepository
    ) {
        this.courseRepository = courseRepository;
        this.quizRepository = quizRepository;
        this.interviewQuestionRepository = interviewQuestionRepository;
        this.chatbotRuleRepository = chatbotRuleRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (courseRepository.count() == 0) {
            seedCoursesAndQuizzes();
            log.info("Seeded initial DevPrep courses, modules, lessons, and sample quiz.");
        }
        if (interviewQuestionRepository.count() == 0) {
            seedInterviewQuestions();
            log.info("Seeded initial DevPrep interview questions.");
        }
        if (chatbotRuleRepository.count() == 0) {
            seedChatbotRules();
            log.info("Seeded initial DevPrep rule-based chatbot rules.");
        }
    }

    private void seedCoursesAndQuizzes() {
        Course coreJava = createCourse(
                "Core Java", "core-java", "Core Java", "Phase 1: Java Foundations",
                CourseDifficulty.BEGINNER, 1, 26,
                "Lang Fundamentals, OOPs, Core Java Library (Strings, Exceptions, Wrappers, Collections) & Java 8."
        );
        CourseModule m1 = createModule(coreJava, "Module 1: Lang Fundamentals",
                "Keywords, Identifiers, Data Types, Variables, Operators, Control Statements & Arrays.", 1);
        m1.getLessons().add(createLesson(m1, "Introduction, Keywords, Data Types & Variables",
                "Java separates variables into Local (stack, no default), Instance (heap), and Static (class-level).",
                "static String platform = \"DevPrep\";\nint score = 95;", "DevPrep 95",
                "Local variables require initialization\nPrimitives store values directly", 18, 1));

        CourseModule m2 = createModule(coreJava, "Module 2: OOPs",
                "Static vs Non-Static, Initialization Blocks, Constructors, Inheritance, Polymorphism & Interfaces.", 2);
        m2.getLessons().add(createLesson(m2, "Static vs Non-Static, Class & Object & Constructor Chaining",
                "Static blocks execute once on class load; instance blocks execute before constructors on object creation.",
                "class Student { Student() { this(\"Aarav\"); } Student(String n) { } }", "Student initialized",
                "this() chains same-class constructors\nsuper() invokes parent constructor", 22, 1));

        coreJava.getModules().addAll(List.of(m1, m2));
        courseRepository.save(coreJava);

        Course springBoot = createCourse(
                "Spring Boot", "spring-boot", "Spring Boot", "Phase 3: Spring Ecosystem",
                CourseDifficulty.INTERMEDIATE, 7, 20,
                "Build production REST APIs with Auto-Configuration, Bean Validation, DTOs, and Global Exception Handling."
        );
        CourseModule sbMod = createModule(springBoot, "Auto-Configuration & Layered REST APIs",
                "Controller -> Service -> Repository architecture with @RestControllerAdvice.", 1);
        sbMod.getLessons().add(createLesson(sbMod, "Spring Boot Layered Architecture & Validation",
                "Keep controllers thin: validate DTOs with @Valid and delegate business logic to @Service classes.",
                "@RestController\n@RequestMapping(\"/api/courses\")\npublic class CourseController {}", "200 OK",
                "Never expose JPA entities directly\nCentralize errors in @RestControllerAdvice", 24, 1));
        springBoot.getModules().add(sbMod);
        courseRepository.save(springBoot);

        Quiz javaQuiz = new Quiz();
        javaQuiz.setCourse(coreJava);
        javaQuiz.setTitle("Core Java OOP & Collections Mastery");
        javaQuiz.setTopic("Core Java");
        javaQuiz.setDifficulty(Difficulty.EASY);
        javaQuiz.setTimeLimitMinutes(8);
        javaQuiz.setPassingScore(70);
        javaQuiz.setDescription("Assess JVM memory, constructors, String Pool, and HashMap contract.");

        Question q1 = new Question();
        q1.setQuiz(javaQuiz);
        q1.setQuestionText("Which contract must hold true for HashMap custom key objects?");
        q1.setExplanation("Equal objects according to equals() must return identical hashCode() integers.");
        q1.setOrderIndex(1);

        Option o1 = new Option();
        o1.setQuestion(q1);
        o1.setOptionText("Equal objects must have the same hashCode()");
        o1.setCorrect(true);

        Option o2 = new Option();
        o2.setQuestion(q1);
        o2.setOptionText("hashCode() must always return 0");
        o2.setCorrect(false);

        q1.setOptions(List.of(o1, o2));
        javaQuiz.setQuestions(List.of(q1));
        quizRepository.save(javaQuiz);
    }

    private void seedInterviewQuestions() {
        InterviewQuestion iq1 = new InterviewQuestion();
        iq1.setTechnology("Core Java");
        iq1.setTopic("OOP & Constructors");
        iq1.setDifficulty(Difficulty.EASY);
        iq1.setQuestionText("Can a constructor be static, final, abstract, or overridden in Java?");
        iq1.setAnswerText("No. Constructors have no return type, belong to object initialization, and are not inherited, though subclasses call super().");

        InterviewQuestion iq2 = new InterviewQuestion();
        iq2.setTechnology("Spring Boot");
        iq2.setTopic("REST & Architecture");
        iq2.setDifficulty(Difficulty.MEDIUM);
        iq2.setQuestionText("Why use DTOs instead of returning JPA @Entity objects directly from REST controllers?");
        iq2.setAnswerText("DTOs decouple API contracts from database schema, prevent sensitive field leaks, and avoid LazyInitializationException.");

        interviewQuestionRepository.saveAll(List.of(iq1, iq2));
    }

    private void seedChatbotRules() {
        ChatbotRule javaRule = new ChatbotRule();
        javaRule.setIntentName("CORE_JAVA");
        javaRule.setKeywords("java,oop,hashmap,collections,multithreading,lambda");
        javaRule.setResponseTemplate("Start with Core Java (Lang Fundamentals, OOPs, Core Java Library & Java 8 Lambdas).");
        javaRule.setSuggestedRoute("/student/courses/1");
        javaRule.setSuggestedLabel("Open Core Java Course");
        javaRule.setPriority(1);

        ChatbotRule springRule = new ChatbotRule();
        springRule.setIntentName("SPRING_BOOT");
        springRule.setKeywords("spring,spring boot,jwt,security,rest,api");
        springRule.setResponseTemplate("Follow Spring Framework -> Spring Boot REST APIs -> Spring Security JWT.");
        springRule.setSuggestedRoute("/student/courses/7");
        springRule.setSuggestedLabel("Open Spring Boot");
        springRule.setPriority(2);

        ChatbotRule roadmapRule = new ChatbotRule();
        roadmapRule.setIntentName("ROADMAP");
        roadmapRule.setKeywords("roadmap,path,become,full stack,stages,guide");
        roadmapRule.setResponseTemplate("Explore our sequential 19-stage Java Full Stack Developer Roadmap.");
        roadmapRule.setSuggestedRoute("/roadmap");
        roadmapRule.setSuggestedLabel("Open Roadmap");
        roadmapRule.setPriority(3);

        chatbotRuleRepository.saveAll(List.of(javaRule, springRule, roadmapRule));
    }

    private static Course createCourse(
            String title, String slug, String category, String phase,
            CourseDifficulty difficulty, int order, int hours, String shortDesc
    ) {
        Course c = new Course();
        c.setTitle(title);
        c.setSlug(slug);
        c.setCategory(category);
        c.setTrackPhase(phase);
        c.setDifficulty(difficulty);
        c.setRoadmapOrder(order);
        c.setEstimatedHours(hours);
        c.setShortDescription(shortDesc);
        c.setDescription(shortDesc);
        c.setPublished(true);
        return c;
    }

    private static CourseModule createModule(Course course, String title, String description, int order) {
        CourseModule m = new CourseModule();
        m.setCourse(course);
        m.setTitle(title);
        m.setDescription(description);
        m.setOrderIndex(order);
        return m;
    }

    private static Lesson createLesson(
            CourseModule module, String title, String content,
            String codeExample, String outputExample, String takeaways,
            int minutes, int order
    ) {
        Lesson l = new Lesson();
        l.setModule(module);
        l.setTitle(title);
        l.setContent(content);
        l.setCodeExample(codeExample);
        l.setOutputExample(outputExample);
        l.setKeyTakeaways(takeaways);
        l.setDurationMinutes(minutes);
        l.setOrderIndex(order);
        return l;
    }
}
