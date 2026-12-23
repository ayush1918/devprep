package com.devprep.dto.interview;

import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.RevisionStatus;

import java.time.Instant;

/**
 * Bookmark record referencing either an interview question or a learning lesson.
 */
public record BookmarkDto(
        Long id,
        BookmarkItemType itemType,
        Long itemId,
        String title,
        String subtitle,
        RevisionStatus revisionStatus,
        Instant createdAt
) {
}
