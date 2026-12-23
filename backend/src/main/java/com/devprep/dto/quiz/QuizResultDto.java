package com.devprep.dto.quiz;

import com.devprep.entity.enums.Difficulty;

import java.time.Instant;
import java.util.List;

/**
 * Graded quiz attempt result with per-question review details.
 */
public record QuizResultDto(
        Long attemptId,
        Long quizId,
        String quizTitle,
        String topic,
        Difficulty difficulty,
        int score,
        int correctCount,
        int totalQuestions,
        int passingScore,
        boolean passed,
        int timeSpentSeconds,
        Instant submittedAt,
        List<QuizQuestionResultDto> questionResults
) {
}
