package com.devprep.dto.admin;

import com.devprep.entity.LoginLog;
import com.devprep.entity.User;
import com.devprep.entity.enums.Role;

import java.time.Instant;

/**
 * Safe login audit projection for the Admin dashboard.
 */
public record LoginLogDto(
        Long id,
        Long userId,
        String fullName,
        String email,
        Role role,
        String loginMethod,
        String status,
        String ipAddress,
        Instant loggedInAt
) {
    public static LoginLogDto from(LoginLog log) {
        User user = log.getUser();
        return new LoginLogDto(
                log.getId(),
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                log.getLoginMethod(),
                log.getStatus(),
                log.getIpAddress(),
                log.getLoggedInAt()
        );
    }
}
