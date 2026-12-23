package com.devprep.dto.quiz;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.util.List;

/**
 * Payload submitted when completing a timed quiz attempt.
 */
public record SubmitQuizRequest(
        @NotNull(message = "Time spent is required")
        @Min(value = 0, message = "Time spent must be zero or positive")
        Integer timeSpentSeconds,

        @NotNull(message = "Answers list is required")
        @Valid
        List<QuestionAnswerRequest> answers
) {
    public record QuestionAnswerRequest(
            @NotNull(message = "Question ID is required")
            Long questionId,
            Long selectedOptionId
    ) {
    }
}
