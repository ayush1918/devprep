package com.devprep.dto.admin;

import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import jakarta.validation.constraints.NotNull;

/**
 * Admin request to update a user's active status and optionally role.
 */
public record UpdateUserStatusRequest(
        @NotNull(message = "User status is required")
        UserStatus status,
        Role role
) {
}
