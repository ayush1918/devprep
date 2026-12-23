package com.devprep.dto;

import java.time.Instant;

/**
 * Response payload describing the running DevPrep API service.
 */
public record PlatformStatusResponse(
        String application,
        String version,
        String status,
        String javaVersion,
        String activeProfile,
        Instant timestamp
) {
}
