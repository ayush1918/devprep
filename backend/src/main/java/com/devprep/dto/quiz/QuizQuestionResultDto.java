package com.devprep.dto.quiz;

import java.util.List;

/**
 * Post-submission question breakdown including the correct option ID and explanation.
 */
public record QuizQuestionResultDto(
        Long questionId,
        String questionText,
        String codeSnippet,
        Long selectedOptionId,
        Long correctOptionId,
        boolean correct,
        String explanation,
        List<QuizOptionDto> options
) {
}
