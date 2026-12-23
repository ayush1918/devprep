package com.devprep.repository;

import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.enums.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    Page<InterviewQuestion> findByTechnologyIgnoreCase(String technology, Pageable pageable);
    Page<InterviewQuestion> findByDifficulty(Difficulty difficulty, Pageable pageable);
    Page<InterviewQuestion> findByTechnologyIgnoreCaseAndDifficulty(
            String technology, Difficulty difficulty, Pageable pageable
    );

    @Query("""
            SELECT iq FROM InterviewQuestion iq
            WHERE (:technology IS NULL OR LOWER(iq.technology) = LOWER(:technology))
              AND (:topic IS NULL OR LOWER(iq.topic) = LOWER(:topic))
              AND (:difficulty IS NULL OR iq.difficulty = :difficulty)
              AND (:search IS NULL
                   OR LOWER(iq.questionText) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(iq.topic) LIKE LOWER(CONCAT('%', :search, '%'))
                   OR LOWER(iq.technology) LIKE LOWER(CONCAT('%', :search, '%')))
            """)
    Page<InterviewQuestion> searchFiltered(
            @Param("technology") String technology,
            @Param("topic") String topic,
            @Param("difficulty") Difficulty difficulty,
            @Param("search") String search,
            Pageable pageable
    );
}
