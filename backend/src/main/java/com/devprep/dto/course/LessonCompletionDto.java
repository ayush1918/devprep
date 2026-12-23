package com.devprep.dto.course;

import java.time.Instant;

/**
 * Response returned when toggling a lesson's completion status.
 */
public record LessonCompletionDto(
        Long lessonId,
        Long courseId,
        boolean completed,
        Instant completedAt,
        int completedLessons,
        int totalLessons,
        int courseProgressPercent
) {
}
