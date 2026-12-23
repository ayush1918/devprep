package com.devprep.dto.course;

import java.util.List;

/**
 * Module grouping ordered lessons within a course.
 */
public record ModuleSummaryDto(
        Long id,
        Long courseId,
        String title,
        String description,
        Integer orderIndex,
        List<LessonSummaryDto> lessons
) {
}
