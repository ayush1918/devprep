package com.devprep.repository;

import com.devprep.entity.QuizResponse;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizResponseRepository extends JpaRepository<QuizResponse, Long> {
    List<QuizResponse> findByAttemptId(Long attemptId);
}
