package com.devprep.dto.quiz;

/**
 * Safe option DTO sent before quiz submission. Never exposes {@code isCorrect}.
 */
public record QuizOptionDto(
        Long id,
        String optionText
) {
}
