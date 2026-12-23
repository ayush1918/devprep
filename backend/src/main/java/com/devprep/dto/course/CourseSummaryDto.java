package com.devprep.dto.course;

import com.devprep.entity.enums.CourseDifficulty;

/**
 * Lightweight course overview projection used in curriculum listings and roadmaps.
 */
public record CourseSummaryDto(
        Long id,
        String title,
        String slug,
        String category,
        String trackPhase,
        CourseDifficulty difficulty,
        String shortDescription,
        String description,
        Integer roadmapOrder,
        Integer estimatedHours,
        boolean published,
        long moduleCount,
        long lessonCount
) {
}
