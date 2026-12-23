package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.course.CourseDetailsDto;
import com.devprep.dto.course.CourseSummaryDto;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.security.UserPrincipal;
import com.devprep.service.CourseLearningService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Public endpoints for browsing published DevPrep courses and syllabus previews.
 */
@RestController
@RequestMapping("/api/public/courses")
public class PublicCourseController {

    private final CourseLearningService courseLearningService;

    public PublicCourseController(CourseLearningService courseLearningService) {
        this.courseLearningService = courseLearningService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseSummaryDto>>> listPublishedCourses(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) CourseDifficulty difficulty,
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                courseLearningService.getPublicCatalog(category, difficulty, search)
        ));
    }

    @GetMapping("/{courseId}")
    public ResponseEntity<ApiResponse<CourseDetailsDto>> getCourseOverview(
            @PathVariable Long courseId,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        Long userId = principal != null ? principal.getId() : null;
        return ResponseEntity.ok(ApiResponse.ok(
                courseLearningService.getCourseDetails(courseId, userId)
        ));
    }
}
