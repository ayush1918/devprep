package com.devprep.dto.quiz;

import com.devprep.entity.enums.Difficulty;

/**
 * Metadata summary for an active quiz without exposing questions or answers.
 */
public record QuizSummaryDto(
        Long id,
        Long courseId,
        String title,
        String topic,
        Difficulty difficulty,
        String description,
        Integer timeLimitMinutes,
        Integer passingScore,
        long questionCount
) {
}
