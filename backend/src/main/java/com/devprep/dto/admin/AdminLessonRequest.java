package com.devprep.dto.admin;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * Admin payload for creating or updating a lesson inside a module.
 */
public record AdminLessonRequest(
        @NotNull(message = "Module ID is required")
        Long moduleId,

        @NotBlank(message = "Lesson title is required")
        @Size(max = 200)
        String title,

        @NotBlank(message = "Lesson content is required")
        String content,

        String codeExample,
        String outputExample,
        List<String> keyTakeaways,

        @Min(value = 1, message = "Duration must be at least 1 minute")
        Integer durationMinutes,

        @Min(value = 1, message = "Order index must be at least 1")
        Integer orderIndex
) {
}
