package com.devprep.dto.auth;

/**
 * Authentication response containing the signed JWT token and safe user profile.
 */
public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresInMs,
        UserSummaryDto user
) {
    public static AuthResponse bearer(String accessToken, long expiresInMs, UserSummaryDto user) {
        return new AuthResponse(accessToken, "Bearer", expiresInMs, user);
    }
}
