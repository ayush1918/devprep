package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.course.CourseDetailsDto;
import com.devprep.dto.course.EnrollmentDto;
import com.devprep.dto.course.LessonCompletionDto;
import com.devprep.dto.course.LessonDetailsDto;
import com.devprep.security.UserPrincipal;
import com.devprep.service.CourseLearningService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Authenticated student endpoints for course details, lesson study, enrollments, and progress tracking.
 */
@RestController
@RequestMapping("/api/student")
public class StudentLearningController {

    private final CourseLearningService courseLearningService;

    public StudentLearningController(CourseLearningService courseLearningService) {
        this.courseLearningService = courseLearningService;
    }

    @GetMapping("/courses/{courseId}")
    public ResponseEntity<ApiResponse<CourseDetailsDto>> getStudentCourseDetails(
            @PathVariable Long courseId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                courseLearningService.getCourseDetails(courseId, principal.getId())
        ));
    }

    @GetMapping("/lessons/{lessonId}")
    public ResponseEntity<ApiResponse<LessonDetailsDto>> getLessonDetails(
            @PathVariable Long lessonId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                courseLearningService.getLessonDetails(lessonId, principal.getId())
        ));
    }

    @PostMapping("/courses/{courseId}/enroll")
    public ResponseEntity<ApiResponse<EnrollmentDto>> enroll(
            @PathVariable Long courseId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        EnrollmentDto enrollment = courseLearningService.enrollInCourse(principal.getId(), courseId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Enrolled in course successfully", enrollment));
    }

    @GetMapping("/enrollments")
    public ResponseEntity<ApiResponse<List<EnrollmentDto>>> myEnrollments(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                courseLearningService.getMyEnrollments(principal.getId())
        ));
    }

    @PostMapping("/lessons/{lessonId}/complete")
    public ResponseEntity<ApiResponse<LessonCompletionDto>> toggleLessonComplete(
            @PathVariable Long lessonId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        LessonCompletionDto result = courseLearningService.toggleLessonCompletion(principal.getId(), lessonId);
        String msg = result.completed() ? "Lesson marked as completed" : "Lesson marked as incomplete";
        return ResponseEntity.ok(ApiResponse.ok(msg, result));
    }
}
