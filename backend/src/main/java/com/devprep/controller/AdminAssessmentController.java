package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.admin.AdminInterviewQuestionRequest;
import com.devprep.dto.admin.AdminQuestionDto;
import com.devprep.dto.admin.AdminQuestionRequest;
import com.devprep.dto.admin.AdminQuizRequest;
import com.devprep.dto.interview.InterviewQuestionDto;
import com.devprep.dto.quiz.QuizSummaryDto;
import com.devprep.service.AdminAssessmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Role-protected admin endpoints for quizzes, MCQ questions/options, and interview question library CRUD.
 */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminAssessmentController {

    private final AdminAssessmentService adminAssessmentService;

    public AdminAssessmentController(AdminAssessmentService adminAssessmentService) {
        this.adminAssessmentService = adminAssessmentService;
    }

    @GetMapping("/quizzes")
    public ResponseEntity<ApiResponse<List<QuizSummaryDto>>> listQuizzes() {
        return ResponseEntity.ok(ApiResponse.ok(adminAssessmentService.listAllQuizzes()));
    }

    @PostMapping("/quizzes")
    public ResponseEntity<ApiResponse<QuizSummaryDto>> createQuiz(@Valid @RequestBody AdminQuizRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Quiz created", adminAssessmentService.createQuiz(request)));
    }

    @PutMapping("/quizzes/{quizId}")
    public ResponseEntity<ApiResponse<QuizSummaryDto>> updateQuiz(
            @PathVariable Long quizId,
            @Valid @RequestBody AdminQuizRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Quiz updated", adminAssessmentService.updateQuiz(quizId, request)));
    }

    @DeleteMapping("/quizzes/{quizId}")
    public ResponseEntity<ApiResponse<Void>> deleteQuiz(@PathVariable Long quizId) {
        adminAssessmentService.deleteQuiz(quizId);
        return ResponseEntity.ok(ApiResponse.ok("Quiz deleted", null));
    }

    @GetMapping("/questions")
    public ResponseEntity<ApiResponse<List<AdminQuestionDto>>> listQuestions(
            @RequestParam(required = false) Long quizId
    ) {
        return ResponseEntity.ok(ApiResponse.ok(adminAssessmentService.listQuizQuestions(quizId)));
    }

    @PostMapping("/questions")
    public ResponseEntity<ApiResponse<AdminQuestionDto>> createQuestion(
            @Valid @RequestBody AdminQuestionRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Question created", adminAssessmentService.createQuestion(request)));
    }

    @PutMapping("/questions/{questionId}")
    public ResponseEntity<ApiResponse<AdminQuestionDto>> updateQuestion(
            @PathVariable Long questionId,
            @Valid @RequestBody AdminQuestionRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Question updated", adminAssessmentService.updateQuestion(questionId, request)));
    }

    @DeleteMapping("/questions/{questionId}")
    public ResponseEntity<ApiResponse<Void>> deleteQuestion(@PathVariable Long questionId) {
        adminAssessmentService.deleteQuestion(questionId);
        return ResponseEntity.ok(ApiResponse.ok("Question deleted", null));
    }

    @PostMapping("/interview-questions")
    public ResponseEntity<ApiResponse<InterviewQuestionDto>> createInterviewQuestion(
            @Valid @RequestBody AdminInterviewQuestionRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Interview question created", adminAssessmentService.createInterviewQuestion(request)));
    }

    @PutMapping("/interview-questions/{id}")
    public ResponseEntity<ApiResponse<InterviewQuestionDto>> updateInterviewQuestion(
            @PathVariable Long id,
            @Valid @RequestBody AdminInterviewQuestionRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Interview question updated", adminAssessmentService.updateInterviewQuestion(id, request)));
    }

    @DeleteMapping("/interview-questions/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteInterviewQuestion(@PathVariable Long id) {
        adminAssessmentService.deleteInterviewQuestion(id);
        return ResponseEntity.ok(ApiResponse.ok("Interview question deleted", null));
    }
}
