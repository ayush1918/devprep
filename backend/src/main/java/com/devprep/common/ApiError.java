package com.devprep.common;

import java.time.Instant;
import java.util.Map;

/**
 * Standard error payload returned by {@link com.devprep.exception.GlobalExceptionHandler}.
 */
public record ApiError(
        int status,
        String error,
        String message,
        String path,
        Map<String, String> fieldErrors,
        Instant timestamp
) {
    public static ApiError of(int status, String error, String message, String path) {
        return new ApiError(status, error, message, path, Map.of(), Instant.now());
    }

    public static ApiError validation(int status, String message, String path, Map<String, String> fieldErrors) {
        return new ApiError(status, "Validation Failed", message, path, fieldErrors, Instant.now());
    }
}
