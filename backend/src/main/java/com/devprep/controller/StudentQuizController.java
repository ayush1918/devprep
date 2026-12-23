package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.common.PageResponse;
import com.devprep.dto.quiz.QuizAttemptSummaryDto;
import com.devprep.dto.quiz.QuizResultDto;
import com.devprep.dto.quiz.QuizSessionDto;
import com.devprep.dto.quiz.QuizSummaryDto;
import com.devprep.dto.quiz.SubmitQuizRequest;
import com.devprep.entity.enums.Difficulty;
import com.devprep.security.UserPrincipal;
import com.devprep.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Authenticated student endpoints for timed MCQ quizzes, automatic grading, and attempt history.
 */
@RestController
@RequestMapping("/api/student/quizzes")
public class StudentQuizController {

    private final QuizService quizService;

    public StudentQuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<QuizSummaryDto>>> listQuizzes(
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                quizService.listActiveQuizzes(topic, difficulty, page, size)
        ));
    }

    @GetMapping("/{quizId}")
    public ResponseEntity<ApiResponse<QuizSessionDto>> getQuizSession(@PathVariable Long quizId) {
        return ResponseEntity.ok(ApiResponse.ok(quizService.getQuizSession(quizId)));
    }

    @PostMapping("/{quizId}/submit")
    public ResponseEntity<ApiResponse<QuizResultDto>> submitQuiz(
            @PathVariable Long quizId,
            @Valid @RequestBody SubmitQuizRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        QuizResultDto result = quizService.submitQuiz(principal.getId(), quizId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Quiz submitted and graded", result));
    }

    @GetMapping("/attempts")
    public ResponseEntity<ApiResponse<PageResponse<QuizAttemptSummaryDto>>> myAttempts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                quizService.getMyAttempts(principal.getId(), page, size)
        ));
    }

    @GetMapping("/attempts/{attemptId}")
    public ResponseEntity<ApiResponse<QuizResultDto>> getAttemptResult(
            @PathVariable Long attemptId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                quizService.getAttemptDetails(principal.getId(), attemptId)
        ));
    }
}
