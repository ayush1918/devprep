package com.devprep.dto.admin;

import com.devprep.entity.enums.Difficulty;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Admin payload for creating or updating a topic quiz.
 */
public record AdminQuizRequest(
        @NotNull(message = "Course ID is required")
        Long courseId,

        @NotBlank(message = "Quiz title is required")
        @Size(max = 180)
        String title,

        @NotBlank(message = "Topic is required")
        @Size(max = 100)
        String topic,

        @NotNull(message = "Difficulty is required")
        Difficulty difficulty,

        String description,

        @Min(value = 1, message = "Time limit must be at least 1 minute")
        @Max(value = 180, message = "Time limit cannot exceed 180 minutes")
        Integer timeLimitMinutes,

        @Min(value = 1, message = "Passing score must be at least 1")
        @Max(value = 100, message = "Passing score cannot exceed 100")
        Integer passingScore,

        Boolean active
) {
}
