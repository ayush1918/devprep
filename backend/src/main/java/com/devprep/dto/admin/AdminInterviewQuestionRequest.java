package com.devprep.dto.admin;

import com.devprep.entity.enums.Difficulty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Admin payload for creating or updating a technical interview question.
 */
public record AdminInterviewQuestionRequest(
        @NotBlank(message = "Technology is required")
        @Size(max = 100)
        String technology,

        @NotBlank(message = "Topic is required")
        @Size(max = 120)
        String topic,

        @NotNull(message = "Difficulty is required")
        Difficulty difficulty,

        @NotBlank(message = "Question text is required")
        String questionText,

        @NotBlank(message = "Answer text is required")
        String answerText,

        String codeExample
) {
}
