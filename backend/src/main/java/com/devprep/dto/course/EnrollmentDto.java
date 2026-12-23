package com.devprep.dto.course;

import com.devprep.entity.enums.CourseDifficulty;

import java.time.Instant;

/**
 * Student course enrollment view with live completion counts.
 */
public record EnrollmentDto(
        Long id,
        Long courseId,
        String courseTitle,
        String courseSlug,
        String category,
        String trackPhase,
        CourseDifficulty difficulty,
        int progressPercent,
        int completedLessons,
        int totalLessons,
        Instant enrolledAt
) {
}
