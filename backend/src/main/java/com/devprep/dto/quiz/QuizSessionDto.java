package com.devprep.dto.quiz;

import com.devprep.entity.enums.Difficulty;

import java.util.List;

/**
 * Timed quiz payload delivered to a student taking the assessment (answers redacted).
 */
public record QuizSessionDto(
        Long id,
        Long courseId,
        String title,
        String topic,
        Difficulty difficulty,
        String description,
        Integer timeLimitMinutes,
        Integer passingScore,
        List<QuizQuestionDto> questions
) {
}
