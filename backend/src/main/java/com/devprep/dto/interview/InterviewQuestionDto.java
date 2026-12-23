package com.devprep.dto.interview;

import com.devprep.entity.enums.Difficulty;
import com.devprep.entity.enums.RevisionStatus;

/**
 * Technical interview Q&A item enriched with the authenticated student's bookmark/revision state.
 */
public record InterviewQuestionDto(
        Long id,
        String technology,
        String topic,
        Difficulty difficulty,
        String questionText,
        String answerText,
        String codeExample,
        boolean bookmarked,
        RevisionStatus revisionStatus
) {
}
