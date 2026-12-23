package com.devprep.repository;

import com.devprep.entity.Course;
import com.devprep.entity.enums.CourseDifficulty;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findBySlug(String slug);
    Optional<Course> findByIdAndPublishedTrue(Long id);
    boolean existsBySlug(String slug);
    List<Course> findByPublishedTrueOrderByRoadmapOrderAsc();
    List<Course> findByPublishedTrueAndDifficultyOrderByRoadmapOrderAsc(CourseDifficulty difficulty);
    List<Course> findAllByOrderByRoadmapOrderAsc();
}
