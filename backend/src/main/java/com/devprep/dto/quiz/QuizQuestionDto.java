package com.devprep.dto.quiz;

import java.util.List;

/**
 * Safe question DTO sent before quiz submission. Never exposes explanations or correct option IDs.
 */
public record QuizQuestionDto(
        Long id,
        String questionText,
        String codeSnippet,
        Integer orderIndex,
        List<QuizOptionDto> options
) {
}
