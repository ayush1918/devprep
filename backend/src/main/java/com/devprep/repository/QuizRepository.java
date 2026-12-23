package com.devprep.repository;

import com.devprep.entity.Quiz;
import com.devprep.entity.enums.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    Optional<Quiz> findByIdAndActiveTrue(Long id);
    List<Quiz> findByCourseIdAndActiveTrue(Long courseId);
    Page<Quiz> findByActiveTrue(Pageable pageable);
    Page<Quiz> findByActiveTrueAndDifficulty(Difficulty difficulty, Pageable pageable);
    Page<Quiz> findByActiveTrueAndTopicIgnoreCase(String topic, Pageable pageable);
    Page<Quiz> findByActiveTrueAndTopicIgnoreCaseAndDifficulty(String topic, Difficulty difficulty, Pageable pageable);
}
