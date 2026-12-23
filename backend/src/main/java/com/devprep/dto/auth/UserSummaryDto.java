package com.devprep.dto.auth;

import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;

import java.time.Instant;

/**
 * Public-safe user projection omitting sensitive credential hashes.
 */
public record UserSummaryDto(
        Long id,
        String fullName,
        String email,
        Role role,
        UserStatus status,
        String targetRole,
        String experienceLevel,
        String bio,
        Integer weeklyGoalMinutes,
        String authProvider,
        Instant lastLoginAt,
        Instant createdAt
) {
    public static UserSummaryDto from(User user) {
        return new UserSummaryDto(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.getStatus(),
                user.getTargetRole(),
                user.getExperienceLevel(),
                user.getBio(),
                user.getWeeklyGoalMinutes(),
                user.getAuthProvider(),
                user.getLastLoginAt(),
                user.getCreatedAt()
        );
    }
}
