package com.devprep.dto.auth;

import jakarta.validation.constraints.NotBlank;

/**
 * Validated request carrying a Google Identity Services ID token credential.
 */
public record GoogleLoginRequest(
        @NotBlank(message = "Google ID token is required")
        String idToken
) {
}
