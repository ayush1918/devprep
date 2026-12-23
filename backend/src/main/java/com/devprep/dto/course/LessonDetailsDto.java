package com.devprep.dto.course;

import java.time.Instant;
import java.util.List;

/**
 * Full lesson reading view including code/output snippets, takeaways, and previous/next navigation.
 */
public record LessonDetailsDto(
        Long id,
        Long moduleId,
        String moduleTitle,
        Long courseId,
        String courseTitle,
        String title,
        String content,
        String codeExample,
        String outputExample,
        List<String> keyTakeaways,
        Integer durationMinutes,
        Integer orderIndex,
        boolean completed,
        Instant completedAt,
        Long previousLessonId,
        Long nextLessonId
) {
}
