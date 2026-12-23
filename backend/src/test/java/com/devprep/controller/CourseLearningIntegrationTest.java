package com.devprep.controller;

import com.devprep.entity.Course;
import com.devprep.entity.CourseModule;
import com.devprep.entity.Lesson;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.repository.CourseModuleRepository;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.LessonRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;
import tools.jackson.databind.ObjectMapper;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class CourseLearningIntegrationTest {

    @Autowired private WebApplicationContext context;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private CourseRepository courseRepository;
    @Autowired private CourseModuleRepository moduleRepository;
    @Autowired private LessonRepository lessonRepository;

    private MockMvc mockMvc;
    private Long publishedCourseId;
    private Long unpublishedCourseId;
    private Long firstLessonId;
    private Long secondLessonId;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        Course published = new Course();
        published.setTitle("Core Java Mastery");
        published.setSlug("core-java-mastery");
        published.setCategory("Core Java");
        published.setTrackPhase("Phase 1: Java Foundations");
        published.setDifficulty(CourseDifficulty.BEGINNER);
        published.setRoadmapOrder(1);
        published.setEstimatedHours(20);
        published.setPublished(true);
        published = courseRepository.save(published);
        publishedCourseId = published.getId();

        Course draft = new Course();
        draft.setTitle("Internal Draft Course");
        draft.setSlug("internal-draft-course");
        draft.setCategory("Spring Boot");
        draft.setTrackPhase("Phase 3");
        draft.setDifficulty(CourseDifficulty.ADVANCED);
        draft.setRoadmapOrder(2);
        draft.setEstimatedHours(10);
        draft.setPublished(false);
        unpublishedCourseId = courseRepository.save(draft).getId();

        CourseModule mod = new CourseModule();
        mod.setCourse(published);
        mod.setTitle("Module 1: Lang Fundamentals");
        mod.setOrderIndex(1);
        mod = moduleRepository.save(mod);

        Lesson l1 = new Lesson();
        l1.setModule(mod);
        l1.setTitle("Variables and Data Types");
        l1.setContent("Java primitives live on stack/heap depending on scope.");
        l1.setCodeExample("int count = 42;");
        l1.setOutputExample("42");
        l1.setKeyTakeaways("Local variables must be initialized\nPrimitives have fixed sizes");
        l1.setDurationMinutes(15);
        l1.setOrderIndex(1);
        firstLessonId = lessonRepository.save(l1).getId();

        Lesson l2 = new Lesson();
        l2.setModule(mod);
        l2.setTitle("Operators & Control Flow");
        l2.setContent("Short-circuit operators evaluate lazily.");
        l2.setDurationMinutes(18);
        l2.setOrderIndex(2);
        secondLessonId = lessonRepository.save(l2).getId();
    }

    @Test
    void publicCatalogShowsPublishedCoursesAndHidesDrafts() throws Exception {
        mockMvc.perform(get("/api/public/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].title").value("Core Java Mastery"))
                .andExpect(jsonPath("$.data[0].lessonCount").value(2));

        mockMvc.perform(get("/api/public/courses/" + unpublishedCourseId))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/student/lessons/" + firstLessonId))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void studentCanEnrollReadLessonAndTrackProgress() throws Exception {
        String token = registerStudentAndGetToken();

        // Enroll in published course -> 201, duplicate -> 409
        mockMvc.perform(post("/api/student/courses/" + publishedCourseId + "/enroll")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.courseTitle").value("Core Java Mastery"))
                .andExpect(jsonPath("$.data.progressPercent").value(0));

        mockMvc.perform(post("/api/student/courses/" + publishedCourseId + "/enroll")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isConflict());

        // Fetch lesson details with prev/next navigation
        mockMvc.perform(get("/api/student/lessons/" + firstLessonId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.title").value("Variables and Data Types"))
                .andExpect(jsonPath("$.data.previousLessonId").doesNotExist())
                .andExpect(jsonPath("$.data.nextLessonId").value(secondLessonId))
                .andExpect(jsonPath("$.data.keyTakeaways.length()").value(2))
                .andExpect(jsonPath("$.data.completed").value(false));

        // Mark first of 2 lessons complete -> 50% course progress
        mockMvc.perform(post("/api/student/lessons/" + firstLessonId + "/complete")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.completed").value(true))
                .andExpect(jsonPath("$.data.completedLessons").value(1))
                .andExpect(jsonPath("$.data.totalLessons").value(2))
                .andExpect(jsonPath("$.data.courseProgressPercent").value(50));

        // Enrollments list reflects synced 50% progress
        mockMvc.perform(get("/api/student/enrollments")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].progressPercent").value(50));
    }

    private String registerStudentAndGetToken() throws Exception {
        String payload = """
                {
                  "fullName": "Kavya Menon",
                  "email": "kavya.menon@devprep.io",
                  "password": "Password@123"
                }
                """;
        MvcResult result = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString())
                .path("data")
                .path("accessToken")
                .asText();
    }
}
