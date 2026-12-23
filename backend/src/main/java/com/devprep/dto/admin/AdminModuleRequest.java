package com.devprep.dto.admin;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Admin payload for creating or updating a course module.
 */
public record AdminModuleRequest(
        @NotNull(message = "Course ID is required")
        Long courseId,

        @NotBlank(message = "Module title is required")
        @Size(max = 180)
        String title,

        String description,

        @Min(value = 1, message = "Order index must be at least 1")
        Integer orderIndex
) {
}
