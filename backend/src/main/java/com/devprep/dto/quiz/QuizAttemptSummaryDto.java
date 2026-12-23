package com.devprep.dto.quiz;

import com.devprep.entity.enums.Difficulty;

import java.time.Instant;

/**
 * Compact quiz attempt entry used in student history tables and analytics.
 */
public record QuizAttemptSummaryDto(
        Long attemptId,
        Long quizId,
        String quizTitle,
        String topic,
        Difficulty difficulty,
        int score,
        int correctCount,
        int totalQuestions,
        boolean passed,
        int timeSpentSeconds,
        Instant submittedAt
) {
}
