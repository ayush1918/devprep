package com.devprep.service;

import com.devprep.common.PageResponse;
import com.devprep.dto.quiz.QuizAttemptSummaryDto;
import com.devprep.dto.quiz.QuizOptionDto;
import com.devprep.dto.quiz.QuizQuestionDto;
import com.devprep.dto.quiz.QuizQuestionResultDto;
import com.devprep.dto.quiz.QuizResultDto;
import com.devprep.dto.quiz.QuizSessionDto;
import com.devprep.dto.quiz.QuizSummaryDto;
import com.devprep.dto.quiz.SubmitQuizRequest;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.entity.QuizAttempt;
import com.devprep.entity.QuizResponse;
import com.devprep.entity.User;
import com.devprep.entity.enums.Difficulty;
import com.devprep.exception.BadRequestException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.QuestionRepository;
import com.devprep.repository.QuizAttemptRepository;
import com.devprep.repository.QuizRepository;
import com.devprep.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Business logic for active quiz discovery, answer-safe quiz sessions, automatic grading,
 * and student attempt history review.
 */
@Service
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final UserRepository userRepository;

    public QuizService(
            QuizRepository quizRepository,
            QuestionRepository questionRepository,
            QuizAttemptRepository attemptRepository,
            UserRepository userRepository
    ) {
        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public PageResponse<QuizSummaryDto> listActiveQuizzes(
            String topic,
            Difficulty difficulty,
            int page,
            int size
    ) {
        Pageable pageable = PageRequest.of(
                Math.max(0, page),
                clampSize(size),
                Sort.by(Sort.Direction.ASC, "id")
        );

        String cleanTopic = (topic == null || topic.isBlank() || "all".equalsIgnoreCase(topic.trim()))
                ? null
                : topic.trim();

        Page<Quiz> resultPage;
        if (cleanTopic != null && difficulty != null) {
            resultPage = quizRepository.findByActiveTrueAndTopicIgnoreCaseAndDifficulty(cleanTopic, difficulty, pageable);
        } else if (cleanTopic != null) {
            resultPage = quizRepository.findByActiveTrueAndTopicIgnoreCase(cleanTopic, pageable);
        } else if (difficulty != null) {
            resultPage = quizRepository.findByActiveTrueAndDifficulty(difficulty, pageable);
        } else {
            resultPage = quizRepository.findByActiveTrue(pageable);
        }

        List<QuizSummaryDto> items = resultPage.getContent().stream()
                .map(quiz -> new QuizSummaryDto(
                        quiz.getId(),
                        quiz.getCourse().getId(),
                        quiz.getTitle(),
                        quiz.getTopic(),
                        quiz.getDifficulty(),
                        quiz.getDescription(),
                        quiz.getTimeLimitMinutes(),
                        quiz.getPassingScore(),
                        questionRepository.countByQuizId(quiz.getId())
                ))
                .toList();

        return new PageResponse<>(
                items,
                resultPage.getNumber(),
                resultPage.getSize(),
                resultPage.getTotalElements(),
                resultPage.getTotalPages(),
                resultPage.isLast()
        );
    }

    @Transactional(readOnly = true)
    public QuizSessionDto getQuizSession(Long quizId) {
        Quiz quiz = findActiveQuizOrThrow(quizId);
        List<Question> orderedQuestions = questionRepository.findByQuizIdOrderByOrderIndexAsc(quizId);

        List<QuizQuestionDto> safeQuestions = orderedQuestions.stream()
                .map(question -> new QuizQuestionDto(
                        question.getId(),
                        question.getQuestionText(),
                        question.getCodeSnippet(),
                        question.getOrderIndex(),
                        question.getOptions().stream()
                                .map(opt -> new QuizOptionDto(opt.getId(), opt.getOptionText()))
                                .toList()
                ))
                .toList();

        return new QuizSessionDto(
                quiz.getId(),
                quiz.getCourse().getId(),
                quiz.getTitle(),
                quiz.getTopic(),
                quiz.getDifficulty(),
                quiz.getDescription(),
                quiz.getTimeLimitMinutes(),
                quiz.getPassingScore(),
                safeQuestions
        );
    }

    @Transactional
    public QuizResultDto submitQuiz(Long userId, Long quizId, SubmitQuizRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
        Quiz quiz = findActiveQuizOrThrow(quizId);
        List<Question> orderedQuestions = questionRepository.findByQuizIdOrderByOrderIndexAsc(quizId);

        if (orderedQuestions.isEmpty()) {
            throw new BadRequestException("Cannot submit an assessment with zero questions.");
        }

        Map<Long, Long> selectedByQuestionId = new HashMap<>();
        for (SubmitQuizRequest.QuestionAnswerRequest answer : request.answers()) {
            selectedByQuestionId.put(answer.questionId(), answer.selectedOptionId());
        }

        QuizAttempt attempt = new QuizAttempt();
        attempt.setUser(user);
        attempt.setQuiz(quiz);
        attempt.setTimeSpentSeconds(request.timeSpentSeconds());

        int correctCount = 0;
        List<QuizResponse> responses = new ArrayList<>();

        for (Question question : orderedQuestions) {
            Long selectedOptId = selectedByQuestionId.get(question.getId());
            Option selectedOption = null;
            if (selectedOptId != null) {
                selectedOption = question.getOptions().stream()
                        .filter(opt -> opt.getId().equals(selectedOptId))
                        .findFirst()
                        .orElseThrow(() -> new BadRequestException(
                                "Option " + selectedOptId + " does not belong to question " + question.getId()
                        ));
            }

            boolean isCorrect = selectedOption != null && selectedOption.isCorrect();
            if (isCorrect) {
                correctCount++;
            }

            QuizResponse response = new QuizResponse();
            response.setAttempt(attempt);
            response.setQuestion(question);
            response.setSelectedOption(selectedOption);
            response.setCorrect(isCorrect);
            responses.add(response);
        }

        int totalQuestions = orderedQuestions.size();
        int score = (int) Math.round((correctCount * 100.0) / totalQuestions);
        boolean passed = score >= quiz.getPassingScore();

        attempt.setTotalQuestions(totalQuestions);
        attempt.setCorrectCount(correctCount);
        attempt.setScore(score);
        attempt.setPassed(passed);
        attempt.setResponses(responses);

        QuizAttempt saved = attemptRepository.save(attempt);
        return toQuizResultDto(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<QuizAttemptSummaryDto> getMyAttempts(Long userId, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), clampSize(size));
        Page<QuizAttempt> attemptPage = attemptRepository.findByUserIdOrderBySubmittedAtDesc(userId, pageable);

        List<QuizAttemptSummaryDto> items = attemptPage.getContent().stream()
                .map(attempt -> new QuizAttemptSummaryDto(
                        attempt.getId(),
                        attempt.getQuiz().getId(),
                        attempt.getQuiz().getTitle(),
                        attempt.getQuiz().getTopic(),
                        attempt.getQuiz().getDifficulty(),
                        attempt.getScore(),
                        attempt.getCorrectCount(),
                        attempt.getTotalQuestions(),
                        attempt.isPassed(),
                        attempt.getTimeSpentSeconds(),
                        attempt.getSubmittedAt()
                ))
                .toList();

        return new PageResponse<>(
                items,
                attemptPage.getNumber(),
                attemptPage.getSize(),
                attemptPage.getTotalElements(),
                attemptPage.getTotalPages(),
                attemptPage.isLast()
        );
    }

    @Transactional(readOnly = true)
    public QuizResultDto getAttemptDetails(Long userId, Long attemptId) {
        QuizAttempt attempt = attemptRepository.findByIdAndUserId(attemptId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz attempt not found with id: " + attemptId));
        return toQuizResultDto(attempt);
    }

    private Quiz findActiveQuizOrThrow(Long quizId) {
        return quizRepository.findByIdAndActiveTrue(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Active quiz not found with id: " + quizId));
    }

    private QuizResultDto toQuizResultDto(QuizAttempt attempt) {
        Quiz quiz = attempt.getQuiz();
        List<QuizQuestionResultDto> questionResults = attempt.getResponses().stream()
                .map(resp -> {
                    Question q = resp.getQuestion();
                    Long correctOptionId = q.getOptions().stream()
                            .filter(Option::isCorrect)
                            .map(Option::getId)
                            .findFirst()
                            .orElse(null);
                    Long selectedOptionId = resp.getSelectedOption() != null ? resp.getSelectedOption().getId() : null;
                    List<QuizOptionDto> optionDtos = q.getOptions().stream()
                            .map(opt -> new QuizOptionDto(opt.getId(), opt.getOptionText()))
                            .toList();
                    return new QuizQuestionResultDto(
                            q.getId(),
                            q.getQuestionText(),
                            q.getCodeSnippet(),
                            selectedOptionId,
                            correctOptionId,
                            resp.isCorrect(),
                            q.getExplanation(),
                            optionDtos
                    );
                })
                .toList();

        return new QuizResultDto(
                attempt.getId(),
                quiz.getId(),
                quiz.getTitle(),
                quiz.getTopic(),
                quiz.getDifficulty(),
                attempt.getScore(),
                attempt.getCorrectCount(),
                attempt.getTotalQuestions(),
                quiz.getPassingScore(),
                attempt.isPassed(),
                attempt.getTimeSpentSeconds(),
                attempt.getSubmittedAt(),
                questionResults
        );
    }

    private static int clampSize(int size) {
        if (size <= 0) return 10;
        return Math.min(size, 50);
    }
}
