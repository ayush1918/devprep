package com.devprep.common;

import java.util.List;

/**
 * Consistent paginated response wrapper for list endpoints.
 */
public record PageResponse<T>(
        List<T> items,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean last
) {
}
