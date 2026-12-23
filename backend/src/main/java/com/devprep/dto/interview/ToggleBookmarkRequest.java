package com.devprep.dto.interview;

import com.devprep.entity.enums.BookmarkItemType;
import jakarta.validation.constraints.NotNull;

/**
 * Request payload to bookmark or unbookmark an interview question or lesson.
 */
public record ToggleBookmarkRequest(
        @NotNull(message = "Bookmark item type is required")
        BookmarkItemType itemType,

        @NotNull(message = "Target item ID is required")
        Long itemId
) {
}
