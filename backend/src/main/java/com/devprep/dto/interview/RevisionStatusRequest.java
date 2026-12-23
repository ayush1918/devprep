package com.devprep.dto.interview;

import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.RevisionStatus;
import jakarta.validation.constraints.NotNull;

/**
 * Request to update or toggle the revision status of a bookmarked item.
 */
public record RevisionStatusRequest(
        @NotNull(message = "Bookmark item type is required")
        BookmarkItemType itemType,

        @NotNull(message = "Target item ID is required")
        Long itemId,

        RevisionStatus revisionStatus
) {
}
