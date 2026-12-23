package com.devprep.dto.course;

/**
 * Compact lesson row returned inside course module outlines.
 */
public record LessonSummaryDto(
        Long id,
        Long moduleId,
        String title,
        Integer durationMinutes,
        Integer orderIndex,
        boolean completed
) {
}
