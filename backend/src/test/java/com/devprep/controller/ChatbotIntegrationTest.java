package com.devprep.controller;

import com.devprep.entity.ChatbotRule;
import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.repository.ChatbotRuleRepository;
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
import tools.jackson.databind.ObjectMapper;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class ChatbotIntegrationTest {

    @Autowired private WebApplicationContext context;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private ChatbotRuleRepository chatbotRuleRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        ChatbotRule rule = new ChatbotRule();
        rule.setIntentName("HIBERNATE_JPA");
        rule.setKeywords("hibernate,jpa,n+1,orm");
        rule.setResponseTemplate("Check Hibernate entity states and solve N+1 queries with JOIN FETCH.");
        rule.setSuggestedRoute("/student/courses/4");
        rule.setSuggestedLabel("Open Hibernate Course");
        rule.setPriority(1);
        rule.setActive(true);
        chatbotRuleRepository.save(rule);
    }

    @Test
    void publicChatbotAnswersMatchedRuleAndValidatesInput() throws Exception {
        mockMvc.perform(post("/api/public/chatbot/ask")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"How do I fix Hibernate N+1 queries?\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.intentName").value("HIBERNATE_JPA"))
                .andExpect(jsonPath("$.data.suggestedRoute").value("/student/courses/4"))
                .andExpect(jsonPath("$.data.matched").value(true));

        mockMvc.perform(post("/api/public/chatbot/ask")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"message\":\"\"}"))
                .andExpect(status().isBadRequest());

        mockMvc.perform(get("/api/public/chatbot/suggestions"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0]").value("Open Hibernate Course"));
    }

    @Test
    void adminChatbotRuleCrudEnforcesRoleAccess() throws Exception {
        User admin = new User();
        admin.setFullName("Admin Bot");
        admin.setEmail("admin.bot@devprep.io");
        admin.setPasswordHash(passwordEncoder.encode("AdminPass@123"));
        admin.setRole(Role.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);
        userRepository.save(admin);

        User student = new User();
        student.setFullName("Student Bot");
        student.setEmail("student.bot@devprep.io");
        student.setPasswordHash(passwordEncoder.encode("StudentPass@123"));
        student.setRole(Role.STUDENT);
        student.setStatus(UserStatus.ACTIVE);
        userRepository.save(student);

        String studentToken = loginAndGetToken("student.bot@devprep.io", "StudentPass@123");
        String adminToken = loginAndGetToken("admin.bot@devprep.io", "AdminPass@123");

        String createPayload = """
                {
                  "intentName": "MYSQL_INDEX",
                  "keywords": ["mysql", "index", "sql"],
                  "responseTemplate": "Follow the Leftmost Prefix Rule in MySQL B-Tree indexes.",
                  "suggestedRoute": "/student/courses/10",
                  "suggestedLabel": "Open MySQL Course",
                  "priority": 2,
                  "active": true
                }
                """;

        mockMvc.perform(post("/api/admin/chatbot-rules")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/admin/chatbot-rules")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.intentName").value("MYSQL_INDEX"));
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
