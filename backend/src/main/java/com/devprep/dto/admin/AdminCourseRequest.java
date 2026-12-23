package com.devprep.dto.admin;

import com.devprep.entity.enums.CourseDifficulty;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Admin payload for creating or updating a curriculum course.
 */
public record AdminCourseRequest(
        @NotBlank(message = "Course title is required")
        @Size(max = 150)
        String title,

        @Size(max = 160)
        String slug,

        @NotBlank(message = "Category is required")
        @Size(max = 100)
        String category,

        @NotBlank(message = "Track phase is required")
        @Size(max = 120)
        String trackPhase,

        @NotNull(message = "Difficulty is required")
        CourseDifficulty difficulty,

        @Size(max = 300)
        String shortDescription,

        String description,

        @Min(value = 1, message = "Roadmap order must be at least 1")
        Integer roadmapOrder,

        @Min(value = 1, message = "Estimated hours must be at least 1")
        Integer estimatedHours,

        Boolean published
) {
}
