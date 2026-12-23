package com.devprep.dto.admin;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * Admin payload for creating or updating an MCQ question and its answer options.
 */
public record AdminQuestionRequest(
        @NotNull(message = "Quiz ID is required")
        Long quizId,

        @NotBlank(message = "Question text is required")
        String questionText,

        String codeSnippet,

        @NotBlank(message = "Explanation is required")
        String explanation,

        @Min(value = 1, message = "Order index must be at least 1")
        Integer orderIndex,

        @NotEmpty(message = "Options are required")
        @Size(min = 2, max = 6, message = "Questions must have between 2 and 6 options")
        @Valid
        List<OptionRequest> options
) {
    public record OptionRequest(
            @NotBlank(message = "Option text is required")
            @Size(max = 500)
            String optionText,
            boolean correct
    ) {
    }
}
