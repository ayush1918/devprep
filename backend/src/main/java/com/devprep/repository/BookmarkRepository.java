package com.devprep.repository;

import com.devprep.entity.Bookmark;
import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.RevisionStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    List<Bookmark> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Bookmark> findByUserIdAndItemTypeOrderByCreatedAtDesc(Long userId, BookmarkItemType itemType);
    Optional<Bookmark> findByUserIdAndItemTypeAndInterviewQuestionId(
            Long userId, BookmarkItemType itemType, Long interviewQuestionId
    );
    Optional<Bookmark> findByUserIdAndItemTypeAndLessonId(
            Long userId, BookmarkItemType itemType, Long lessonId
    );
    long countByUserIdAndItemTypeAndRevisionStatus(
            Long userId, BookmarkItemType itemType, RevisionStatus revisionStatus
    );
}
