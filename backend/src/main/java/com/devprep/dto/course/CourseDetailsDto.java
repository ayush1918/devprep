package com.devprep.dto.course;

import java.util.List;

/**
 * Full course syllabus view with ordered modules, lessons, and student progress summary.
 */
public record CourseDetailsDto(
        CourseSummaryDto course,
        List<ModuleSummaryDto> modules,
        boolean enrolled,
        int completedLessons,
        int totalLessons,
        int progressPercent
) {
}
