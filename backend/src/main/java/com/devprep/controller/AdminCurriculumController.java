package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.admin.AdminCourseRequest;
import com.devprep.dto.admin.AdminLessonRequest;
import com.devprep.dto.admin.AdminModuleRequest;
import com.devprep.dto.course.CourseSummaryDto;
import com.devprep.dto.course.LessonDetailsDto;
import com.devprep.dto.course.ModuleSummaryDto;
import com.devprep.service.AdminContentService;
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
 * Role-protected admin endpoints for managing courses, modules, and lessons.
 */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminCurriculumController {

    private final AdminContentService adminContentService;

    public AdminCurriculumController(AdminContentService adminContentService) {
        this.adminContentService = adminContentService;
    }

    @GetMapping("/courses")
    public ResponseEntity<ApiResponse<List<CourseSummaryDto>>> listCourses() {
        return ResponseEntity.ok(ApiResponse.ok(adminContentService.listAllCourses()));
    }

    @PostMapping("/courses")
    public ResponseEntity<ApiResponse<CourseSummaryDto>> createCourse(@Valid @RequestBody AdminCourseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Course created", adminContentService.createCourse(request)));
    }

    @PutMapping("/courses/{courseId}")
    public ResponseEntity<ApiResponse<CourseSummaryDto>> updateCourse(
            @PathVariable Long courseId,
            @Valid @RequestBody AdminCourseRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Course updated", adminContentService.updateCourse(courseId, request)));
    }

    @DeleteMapping("/courses/{courseId}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long courseId) {
        adminContentService.deleteCourse(courseId);
        return ResponseEntity.ok(ApiResponse.ok("Course deleted", null));
    }

    @GetMapping("/modules")
    public ResponseEntity<ApiResponse<List<ModuleSummaryDto>>> listModules(
            @RequestParam(required = false) Long courseId
    ) {
        return ResponseEntity.ok(ApiResponse.ok(adminContentService.listModules(courseId)));
    }

    @PostMapping("/modules")
    public ResponseEntity<ApiResponse<ModuleSummaryDto>> createModule(@Valid @RequestBody AdminModuleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Module created", adminContentService.createModule(request)));
    }

    @PutMapping("/modules/{moduleId}")
    public ResponseEntity<ApiResponse<ModuleSummaryDto>> updateModule(
            @PathVariable Long moduleId,
            @Valid @RequestBody AdminModuleRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Module updated", adminContentService.updateModule(moduleId, request)));
    }

    @DeleteMapping("/modules/{moduleId}")
    public ResponseEntity<ApiResponse<Void>> deleteModule(@PathVariable Long moduleId) {
        adminContentService.deleteModule(moduleId);
        return ResponseEntity.ok(ApiResponse.ok("Module deleted", null));
    }

    @GetMapping("/lessons")
    public ResponseEntity<ApiResponse<List<LessonDetailsDto>>> listLessons(
            @RequestParam(required = false) Long moduleId
    ) {
        return ResponseEntity.ok(ApiResponse.ok(adminContentService.listLessons(moduleId)));
    }

    @PostMapping("/lessons")
    public ResponseEntity<ApiResponse<LessonDetailsDto>> createLesson(@Valid @RequestBody AdminLessonRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Lesson created", adminContentService.createLesson(request)));
    }

    @PutMapping("/lessons/{lessonId}")
    public ResponseEntity<ApiResponse<LessonDetailsDto>> updateLesson(
            @PathVariable Long lessonId,
            @Valid @RequestBody AdminLessonRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Lesson updated", adminContentService.updateLesson(lessonId, request)));
    }

    @DeleteMapping("/lessons/{lessonId}")
    public ResponseEntity<ApiResponse<Void>> deleteLesson(@PathVariable Long lessonId) {
        adminContentService.deleteLesson(lessonId);
        return ResponseEntity.ok(ApiResponse.ok("Lesson deleted", null));
    }
}
