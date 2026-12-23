package com.devprep.dto.admin;

import java.util.List;

/**
 * Admin-only view of an MCQ question exposing which option is marked correct.
 */
public record AdminQuestionDto(
        Long id,
        Long quizId,
        String questionText,
        String codeSnippet,
        String explanation,
        Integer orderIndex,
        List<AdminOptionDto> options
) {
    public record AdminOptionDto(
            Long id,
            String optionText,
            boolean correct
    ) {
    }
}
