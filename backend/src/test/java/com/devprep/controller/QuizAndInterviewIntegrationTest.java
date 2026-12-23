package com.devprep.controller;

import com.devprep.entity.Course;
import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.entity.enums.Difficulty;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.InterviewQuestionRepository;
import com.devprep.repository.QuizRepository;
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
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class QuizAndInterviewIntegrationTest {

    @Autowired private WebApplicationContext context;
    @Autowired private ObjectMapper objectMapper;
    @Autowired private CourseRepository courseRepository;
    @Autowired private QuizRepository quizRepository;
    @Autowired private InterviewQuestionRepository interviewQuestionRepository;

    private MockMvc mockMvc;
    private Long quizId;
    private Long questionId;
    private Long correctOptionId;
    private Long interviewQuestionId;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        Course course = new Course();
        course.setTitle("Core Java");
        course.setSlug("core-java-quiz-test");
        course.setCategory("Core Java");
        course.setTrackPhase("Phase 1");
        course.setDifficulty(CourseDifficulty.BEGINNER);
        course.setRoadmapOrder(1);
        course.setEstimatedHours(18);
        course = courseRepository.save(course);

        Quiz quiz = new Quiz();
        quiz.setCourse(course);
        quiz.setTitle("Core Java OOP Assessment");
        quiz.setTopic("Core Java");
        quiz.setDifficulty(Difficulty.EASY);
        quiz.setTimeLimitMinutes(8);
        quiz.setPassingScore(70);
        quiz.setActive(true);

        Question q1 = new Question();
        q1.setQuiz(quiz);
        q1.setQuestionText("Which block executes first during class loading?");
        q1.setExplanation("Static initialization blocks execute once when the class loads.");
        q1.setOrderIndex(1);

        Option o1 = new Option();
        o1.setQuestion(q1);
        o1.setOptionText("Static block");
        o1.setCorrect(true);

        Option o2 = new Option();
        o2.setQuestion(q1);
        o2.setOptionText("Constructor");
        o2.setCorrect(false);

        q1.setOptions(List.of(o1, o2));
        quiz.setQuestions(List.of(q1));

        Quiz savedQuiz = quizRepository.save(quiz);
        quizId = savedQuiz.getId();
        Question savedQuestion = savedQuiz.getQuestions().get(0);
        questionId = savedQuestion.getId();
        correctOptionId = savedQuestion.getOptions().stream()
                .filter(Option::isCorrect)
                .findFirst()
                .orElseThrow()
                .getId();

        InterviewQuestion iq = new InterviewQuestion();
        iq.setTechnology("Core Java");
        iq.setTopic("Collections");
        iq.setDifficulty(Difficulty.MEDIUM);
        iq.setQuestionText("Why must equals() and hashCode() be overridden together?");
        iq.setAnswerText("HashMap requires equal objects to share identical bucket hash codes.");
        iq.setCodeExample("Objects.hash(id, name)");
        interviewQuestionId = interviewQuestionRepository.save(iq).getId();
    }

    @Test
    void quizSessionHidesAnswersBeforeSubmissionAndGradesAfterSubmit() throws Exception {
        String studentToken = registerAndGetToken("quiz.student@devprep.io");
        String otherStudentToken = registerAndGetToken("other.student@devprep.io");

        // Pre-submission session must NOT expose isCorrect or explanation
        mockMvc.perform(get("/api/student/quizzes/" + quizId)
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.questions[0].explanation").doesNotExist())
                .andExpect(jsonPath("$.data.questions[0].options[0].correct").doesNotExist())
                .andExpect(jsonPath("$.data.questions[0].options[0].isCorrect").doesNotExist());

        // Submit answer -> server grades and exposes explanation & correctOptionId
        String submitPayload = """
                {
                  "timeSpentSeconds": 45,
                  "answers": [
                    { "questionId": %d, "selectedOptionId": %d }
                  ]
                }
                """.formatted(questionId, correctOptionId);

        MvcResult submitRes = mockMvc.perform(post("/api/student/quizzes/" + quizId + "/submit")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(submitPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.score").value(100))
                .andExpect(jsonPath("$.data.passed").value(true))
                .andExpect(jsonPath("$.data.questionResults[0].correctOptionId").value(correctOptionId))
                .andExpect(jsonPath("$.data.questionResults[0].explanation")
                        .value("Static initialization blocks execute once when the class loads."))
                .andReturn();

        JsonNode submittedJson = objectMapper.readTree(submitRes.getResponse().getContentAsString());
        long attemptId = submittedJson.path("data").path("attemptId").asLong();

        // History lists attempt for owner, but another student cannot read it
        mockMvc.perform(get("/api/student/quizzes/attempts")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.items.length()").value(1));

        mockMvc.perform(get("/api/student/quizzes/attempts/" + attemptId)
                        .header("Authorization", "Bearer " + otherStudentToken))
                .andExpect(status().isNotFound());
    }

    @Test
    void interviewSearchBookmarksAndRevisionStatusWorkEndToEnd() throws Exception {
        String token = registerAndGetToken("iq.student@devprep.io");

        mockMvc.perform(get("/api/student/interview-questions")
                        .param("technology", "Core Java")
                        .param("difficulty", "MEDIUM")
                        .param("search", "hashCode")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.items.length()").value(1))
                .andExpect(jsonPath("$.data.items[0].bookmarked").value(false));

        // Toggle bookmark -> true
        mockMvc.perform(post("/api/student/bookmarks/toggle")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"itemType\":\"INTERVIEW_QUESTION\",\"itemId\":" + interviewQuestionId + "}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.bookmarked").value(true));

        // Update revision status -> REVISED
        mockMvc.perform(patch("/api/student/bookmarks/revision")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"itemType\":\"INTERVIEW_QUESTION\",\"itemId\":" + interviewQuestionId + ",\"revisionStatus\":\"REVISED\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.revisionStatus").value("REVISED"));

        // Verify bookmarks list reflects REVISED
        mockMvc.perform(get("/api/student/bookmarks")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1))
                .andExpect(jsonPath("$.data[0].revisionStatus").value("REVISED"));
    }

    private String registerAndGetToken(String email) throws Exception {
        String payload = """
                {
                  "fullName": "Test Student",
                  "email": "%s",
                  "password": "Password@123"
                }
                """.formatted(email);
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
