package com.devprep.service;

import com.devprep.dto.quiz.QuizResultDto;
import com.devprep.dto.quiz.QuizSessionDto;
import com.devprep.dto.quiz.SubmitQuizRequest;
import com.devprep.entity.Course;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.entity.QuizAttempt;
import com.devprep.entity.User;
import com.devprep.entity.enums.Difficulty;
import com.devprep.exception.BadRequestException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.QuestionRepository;
import com.devprep.repository.QuizAttemptRepository;
import com.devprep.repository.QuizRepository;
import com.devprep.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class QuizServiceTest {

    @Mock private QuizRepository quizRepository;
    @Mock private QuestionRepository questionRepository;
    @Mock private QuizAttemptRepository attemptRepository;
    @Mock private UserRepository userRepository;

    @InjectMocks
    private QuizService quizService;

    @Test
    void getQuizSessionReturnsOrderedQuestionsWithoutExposingAnswers() {
        Quiz quiz = sampleQuiz();
        Question q1 = question(10L, quiz, 1, 101L, true, 102L, false);

        when(quizRepository.findByIdAndActiveTrue(1L)).thenReturn(Optional.of(quiz));
        when(questionRepository.findByQuizIdOrderByOrderIndexAsc(1L)).thenReturn(List.of(q1));

        QuizSessionDto session = quizService.getQuizSession(1L);

        assertEquals(1, session.questions().size());
        assertEquals(2, session.questions().get(0).options().size());
        assertEquals("Option 101", session.questions().get(0).options().get(0).optionText());
    }

    @Test
    void submitQuizGradesAutomaticallyAndReturnsExplanations() {
        User user = new User();
        user.setId(5L);
        Quiz quiz = sampleQuiz();
        Question q1 = question(10L, quiz, 1, 101L, true, 102L, false);
        Question q2 = question(20L, quiz, 2, 201L, false, 202L, true);

        when(userRepository.findById(5L)).thenReturn(Optional.of(user));
        when(quizRepository.findByIdAndActiveTrue(1L)).thenReturn(Optional.of(quiz));
        when(questionRepository.findByQuizIdOrderByOrderIndexAsc(1L)).thenReturn(List.of(q1, q2));
        when(attemptRepository.save(any(QuizAttempt.class))).thenAnswer(inv -> {
            QuizAttempt attempt = inv.getArgument(0);
            attempt.setId(99L);
            return attempt;
        });

        SubmitQuizRequest request = new SubmitQuizRequest(
                120,
                List.of(
                        new SubmitQuizRequest.QuestionAnswerRequest(10L, 101L),
                        new SubmitQuizRequest.QuestionAnswerRequest(20L, 201L)
                )
        );

        QuizResultDto result = quizService.submitQuiz(5L, 1L, request);

        assertEquals(99L, result.attemptId());
        assertEquals(50, result.score());
        assertEquals(1, result.correctCount());
        assertEquals(2, result.totalQuestions());
        assertFalse(result.passed());
        assertTrue(result.questionResults().get(0).correct());
        assertEquals(101L, result.questionResults().get(0).correctOptionId());
        assertFalse(result.questionResults().get(1).correct());
        assertEquals(202L, result.questionResults().get(1).correctOptionId());
    }

    @Test
    void submitQuizRejectsOptionFromAnotherQuestion() {
        User user = new User();
        user.setId(5L);
        Quiz quiz = sampleQuiz();
        Question q1 = question(10L, quiz, 1, 101L, true, 102L, false);

        when(userRepository.findById(5L)).thenReturn(Optional.of(user));
        when(quizRepository.findByIdAndActiveTrue(1L)).thenReturn(Optional.of(quiz));
        when(questionRepository.findByQuizIdOrderByOrderIndexAsc(1L)).thenReturn(List.of(q1));

        SubmitQuizRequest tampered = new SubmitQuizRequest(
                60,
                List.of(new SubmitQuizRequest.QuestionAnswerRequest(10L, 999L))
        );

        assertThrows(BadRequestException.class, () -> quizService.submitQuiz(5L, 1L, tampered));
    }

    @Test
    void getAttemptDetailsRejectsAccessToAnotherUsersAttempt() {
        when(attemptRepository.findByIdAndUserId(77L, 5L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> quizService.getAttemptDetails(5L, 77L));
    }

    private static Quiz sampleQuiz() {
        Course course = new Course();
        course.setId(1L);
        Quiz quiz = new Quiz();
        quiz.setId(1L);
        quiz.setCourse(course);
        quiz.setTitle("Core Java Quiz");
        quiz.setTopic("Core Java");
        quiz.setDifficulty(Difficulty.EASY);
        quiz.setPassingScore(70);
        quiz.setTimeLimitMinutes(10);
        quiz.setActive(true);
        return quiz;
    }

    private static Question question(
            Long id, Quiz quiz, int order,
            Long opt1Id, boolean opt1Correct,
            Long opt2Id, boolean opt2Correct
    ) {
        Question q = new Question();
        q.setId(id);
        q.setQuiz(quiz);
        q.setQuestionText("Question " + id);
        q.setExplanation("Explanation for " + id);
        q.setOrderIndex(order);

        Option o1 = new Option();
        o1.setId(opt1Id);
        o1.setQuestion(q);
        o1.setOptionText("Option " + opt1Id);
        o1.setCorrect(opt1Correct);

        Option o2 = new Option();
        o2.setId(opt2Id);
        o2.setQuestion(q);
        o2.setOptionText("Option " + opt2Id);
        o2.setCorrect(opt2Correct);

        q.setOptions(List.of(o1, o2));
        return q;
    }
}
