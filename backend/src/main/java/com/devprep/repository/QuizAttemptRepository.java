package com.devprep.repository;

import com.devprep.entity.QuizAttempt;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    Optional<QuizAttempt> findByIdAndUserId(Long id, Long userId);
    List<QuizAttempt> findByUserIdOrderBySubmittedAtDesc(Long userId);
    Page<QuizAttempt> findByUserIdOrderBySubmittedAtDesc(Long userId, Pageable pageable);
    List<QuizAttempt> findByUserIdAndQuizIdOrderBySubmittedAtDesc(Long userId, Long quizId);

    @Query("SELECT COALESCE(AVG(qa.score), 0) FROM QuizAttempt qa")
    Double findAverageScore();
}
