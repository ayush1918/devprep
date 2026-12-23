package com.devprep.controller;

import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class AdminSecurityAndCrudIntegrationTest {

    @Autowired private WebApplicationContext context;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    private MockMvc mockMvc;
    private String adminToken;
    private String studentToken;
    private Long studentId;

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        User admin = new User();
        admin.setFullName("Admin Architect");
        admin.setEmail("admin.ops@devprep.io");
        admin.setPasswordHash(passwordEncoder.encode("AdminPass@123"));
        admin.setRole(Role.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);
        userRepository.save(admin);

        User student = new User();
        student.setFullName("Student Learner");
        student.setEmail("student.ops@devprep.io");
        student.setPasswordHash(passwordEncoder.encode("StudentPass@123"));
        student.setRole(Role.STUDENT);
        student.setStatus(UserStatus.ACTIVE);
        studentId = userRepository.save(student).getId();

        adminToken = loginAndGetToken("admin.ops@devprep.io", "AdminPass@123");
        studentToken = loginAndGetToken("student.ops@devprep.io", "StudentPass@123");
    }

    @Test
    void studentIsForbiddenFromAllAdminEndpoints() throws Exception {
        mockMvc.perform(get("/api/admin/stats")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/login-logs")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/users")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/admin/courses")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"Spring\",\"category\":\"Spring\",\"trackPhase\":\"P3\",\"difficulty\":\"BEGINNER\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanManageUsersCurriculumQuizzesMcqsAndStats() throws Exception {
        // 1. Create Course -> Module -> Lesson
        MvcResult courseRes = mockMvc.perform(post("/api/admin/courses")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Spring Boot Pro",
                                  "category": "Spring Boot",
                                  "trackPhase": "Phase 3",
                                  "difficulty": "INTERMEDIATE",
                                  "roadmapOrder": 7,
                                  "estimatedHours": 20,
                                  "published": true
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.slug").value("spring-boot-pro"))
                .andReturn();
        long courseId = readId(courseRes);

        MvcResult modRes = mockMvc.perform(post("/api/admin/modules")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"courseId\":" + courseId + ",\"title\":\"Auto Configuration\",\"orderIndex\":1}"))
                .andExpect(status().isCreated())
                .andReturn();
        long moduleId = readId(modRes);

        mockMvc.perform(post("/api/admin/lessons")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"moduleId\":" + moduleId + ",\"title\":\"REST Controllers\",\"content\":\"Use DTOs and @Valid\",\"durationMinutes\":15,\"orderIndex\":1}"))
                .andExpect(status().isCreated());

        // 2. Create Quiz -> MCQ Question (reject invalid 0/2 correct options)
        MvcResult quizRes = mockMvc.perform(post("/api/admin/quizzes")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"courseId\":" + courseId + ",\"title\":\"Boot Quiz\",\"topic\":\"Spring Boot\",\"difficulty\":\"MEDIUM\",\"timeLimitMinutes\":10,\"passingScore\":70}"))
                .andExpect(status().isCreated())
                .andReturn();
        long quizId = readId(quizRes);

        mockMvc.perform(post("/api/admin/questions")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "quizId": %d,
                                  "questionText": "Invalid question with 0 correct",
                                  "explanation": "Must reject",
                                  "orderIndex": 1,
                                  "options": [
                                    { "optionText": "A", "correct": false },
                                    { "optionText": "B", "correct": false }
                                  ]
                                }
                                """.formatted(quizId)))
                .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/admin/questions")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "quizId": %d,
                                  "questionText": "Which annotation marks a REST controller?",
                                  "explanation": "@RestController combines @Controller and @ResponseBody.",
                                  "orderIndex": 1,
                                  "options": [
                                    { "optionText": "@RestController", "correct": true },
                                    { "optionText": "@Repository", "correct": false }
                                  ]
                                }
                                """.formatted(quizId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.options[0].correct").value(true));

        // 3. Create Interview Question & Toggle Student Status & Read Stats
        MvcResult iqRes = mockMvc.perform(post("/api/admin/interview-questions")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"technology\":\"Spring Boot\",\"topic\":\"REST\",\"difficulty\":\"EASY\",\"questionText\":\"Why use DTOs?\",\"answerText\":\"Decouple API from DB.\"}"))
                .andExpect(status().isCreated())
                .andReturn();
        long iqId = readId(iqRes);

        mockMvc.perform(patch("/api/admin/users/" + studentId)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"status\":\"INACTIVE\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("INACTIVE"));

        mockMvc.perform(get("/api/admin/stats")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalCourses").value(1))
                .andExpect(jsonPath("$.data.totalLessons").value(1))
                .andExpect(jsonPath("$.data.totalQuestions").value(1))
                .andExpect(jsonPath("$.data.totalInterviewQuestions").value(1))
                .andExpect(jsonPath("$.data.activeToday").value(2));

        mockMvc.perform(get("/api/admin/login-logs")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.items.length()").value(2))
                .andExpect(jsonPath("$.data.items[0].loginMethod").value("LOCAL"));

        mockMvc.perform(delete("/api/admin/interview-questions/" + iqId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk());
    }

    private long readId(MvcResult result) throws Exception {
        JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
        return root.path("data").path("id").asLong();
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString())
                .path("data")
                .path("accessToken")
                .asText();
    }
}
